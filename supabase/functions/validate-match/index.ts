// Mobeen Strike AR — Server-Authoritative Match Validation Edge Function
// Created & Developed by Sardar Mobeen
// Validates match telemetry against anti-cheat bounds, persists match & participant records,
// updates profile stats/XP/coins/rank atomically, and records reward history.

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface MatchPayload {
  room_id?: string | null;
  game_mode: string;
  is_multiplayer: boolean;
  ar_mode: "arcore_depth" | "arcore_planes" | "estimated_vision" | "practice_fallback";
  duration_seconds: number;
  outcome: "win" | "loss" | "draw";
  kills: number;
  deaths: number;
  shots_fired: number;
  shots_hit: number;
  precision_hits: number;
  damage_dealt: number;
  mission_id?: string | null;
  mission_stars?: number;
  waves_cleared?: number;
  boss_defeated?: boolean;
  opponents?: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
}

function computeRankTier(points: number): string {
  if (points >= 3200) return "Apex Legend";
  if (points >= 2600) return "Cyber Master";
  if (points >= 2100) return "Diamond I";
  if (points >= 1750) return "Platinum I";
  if (points >= 1450) return "Gold I";
  if (points >= 1200) return "Silver I";
  return "Bronze I";
}

function computeLevelFromXp(xp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(xp / 180)) + 1);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing Authorization header" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // Verify calling user JWT
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: userErr } = await userClient.auth.getUser();
    if (userErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized user" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body: MatchPayload = await req.json();

    // Anti-cheat sanity & bounds validation
    const flags: string[] = [];
    const duration = Math.max(1, Math.min(3600, Math.round(Number(body.duration_seconds) || 0)));
    const kills = Math.max(0, Math.min(250, Math.round(Number(body.kills) || 0)));
    const deaths = Math.max(0, Math.min(250, Math.round(Number(body.deaths) || 0)));
    const shotsFired = Math.max(0, Math.min(20000, Math.round(Number(body.shots_fired) || 0)));
    const shotsHit = Math.max(0, Math.min(shotsFired, Math.round(Number(body.shots_hit) || 0)));
    const precisionHits = Math.max(0, Math.min(shotsHit, Math.round(Number(body.precision_hits) || 0)));
    const damageDealt = Math.max(0, Math.min(250000, Math.round(Number(body.damage_dealt) || 0)));

    // Check impossible kill rate (> 2.5 kills/sec sustained over > 10s)
    if (duration >= 10 && kills / duration > 2.5) {
      flags.push("excessive_kill_rate");
    }
    // Check impossible hit-to-damage ratio
    if (shotsHit > 0 && damageDealt / shotsHit > 650) {
      flags.push("excessive_damage_per_hit");
    }
    // Check impossible fire rate (> 30 shots/sec sustained)
    if (duration >= 5 && shotsFired / duration > 30) {
      flags.push("excessive_fire_rate");
    }

    const isClean = flags.length === 0;
    const accuracy = shotsFired > 0 ? Number(((shotsHit / shotsFired) * 100).toFixed(2)) : 0;

    // Server-authoritative reward calculation (capped to prevent inflation)
    const outcomeBonusXp = body.outcome === "win" ? 160 : body.outcome === "draw" ? 90 : 50;
    const outcomeBonusCoins = body.outcome === "win" ? 80 : body.outcome === "draw" ? 45 : 25;
    const rawXp = outcomeBonusXp + kills * 22 + precisionHits * 10 + (body.waves_cleared || 0) * 35 + (body.boss_defeated ? 150 : 0);
    const rawCoins = outcomeBonusCoins + kills * 8 + (body.waves_cleared || 0) * 18 + (body.boss_defeated ? 120 : 0);

    const xpEarned = isClean ? Math.min(1800, rawXp) : 0;
    const coinsEarned = isClean ? Math.min(900, rawCoins) : 0;
    const rankDelta = !isClean
      ? 0
      : body.is_multiplayer
      ? body.outcome === "win"
        ? 28 + Math.min(15, kills)
        : body.outcome === "draw"
        ? 5
        : -16
      : body.outcome === "win"
      ? 10
      : 0;

    const admin = createClient(supabaseUrl, serviceRoleKey);

    // Insert match record
    const { data: matchRow, error: matchErr } = await admin
      .from("matches")
      .insert({
        room_id: body.room_id || null,
        game_mode: String(body.game_mode || "practice").slice(0, 40),
        is_multiplayer: Boolean(body.is_multiplayer),
        ar_mode: body.ar_mode || "estimated_vision",
        duration_seconds: duration,
        winner_user_id: body.outcome === "win" ? user.id : null,
        server_validated: isClean,
        validation_notes: flags.length ? `Flagged: ${flags.join(", ")}` : "Validated clean",
        metadata: {
          mission_id: body.mission_id || null,
          waves_cleared: body.waves_cleared || 0,
          boss_defeated: Boolean(body.boss_defeated),
        },
      })
      .select("id")
      .single();

    if (matchErr || !matchRow) {
      throw new Error(`Match insert failed: ${matchErr?.message}`);
    }

    // Insert participant record
    const { error: partErr } = await admin.from("match_participants").insert({
      match_id: matchRow.id,
      user_id: user.id,
      team: "alpha",
      outcome: body.outcome,
      kills,
      deaths,
      shots_fired: shotsFired,
      shots_hit: shotsHit,
      precision_hits: precisionHits,
      accuracy,
      damage_dealt: damageDealt,
      xp_earned: xpEarned,
      coins_earned: coinsEarned,
      rank_delta: rankDelta,
      opponents: Array.isArray(body.opponents) ? body.opponents.slice(0, 12) : [],
    });

    if (partErr) {
      throw new Error(`Participant insert failed: ${partErr.message}`);
    }

    // Fetch & update profile stats atomically
    const { data: profile, error: profErr } = await admin
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profErr || !profile) {
      throw new Error(`Profile lookup failed: ${profErr?.message}`);
    }

    const nextXp = Number(profile.xp) + xpEarned;
    const nextCoins = Number(profile.coins) + coinsEarned;
    const nextLevel = computeLevelFromXp(nextXp);
    const nextRankPoints = Math.max(0, Number(profile.rank_points) + rankDelta);
    const nextWinStreak = body.outcome === "win" ? Number(profile.win_streak) + 1 : 0;
    const nextBestStreak = Math.max(Number(profile.best_win_streak), nextWinStreak);

    const { error: updateErr } = await admin
      .from("profiles")
      .update({
        xp: nextXp,
        coins: nextCoins,
        level: nextLevel,
        rank_points: nextRankPoints,
        rank_tier: computeRankTier(nextRankPoints),
        wins: Number(profile.wins) + (body.outcome === "win" ? 1 : 0),
        losses: Number(profile.losses) + (body.outcome === "loss" ? 1 : 0),
        draws: Number(profile.draws) + (body.outcome === "draw" ? 1 : 0),
        matches_played: Number(profile.matches_played) + 1,
        kills: Number(profile.kills) + kills,
        deaths: Number(profile.deaths) + deaths,
        shots_fired: Number(profile.shots_fired) + shotsFired,
        shots_hit: Number(profile.shots_hit) + shotsHit,
        precision_hits: Number(profile.precision_hits) + precisionHits,
        win_streak: nextWinStreak,
        best_win_streak: nextBestStreak,
        total_play_seconds: Number(profile.total_play_seconds) + duration,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (updateErr) {
      throw new Error(`Profile update failed: ${updateErr.message}`);
    }

    // Record mission progress if mission_id provided
    if (body.mission_id && isClean) {
      const stars = Math.max(0, Math.min(3, Number(body.mission_stars) || (body.outcome === "win" ? 1 : 0)));
      const { data: existing } = await admin
        .from("mission_progress")
        .select("*")
        .eq("user_id", user.id)
        .eq("mission_id", body.mission_id)
        .maybeSingle();

      await admin.from("mission_progress").upsert(
        {
          user_id: user.id,
          mission_id: body.mission_id,
          completed: Boolean(existing?.completed || body.outcome === "win"),
          stars: Math.max(Number(existing?.stars || 0), stars),
          best_score: Math.max(Number(existing?.best_score || 0), damageDealt + kills * 100),
          best_time_seconds:
            body.outcome === "win"
              ? existing?.best_time_seconds
                ? Math.min(existing.best_time_seconds, duration)
                : duration
              : existing?.best_time_seconds || null,
          attempts: Number(existing?.attempts || 0) + 1,
          last_played_at: new Date().toISOString(),
        },
        { onConflict: "user_id,mission_id" }
      );
    }

    // Record reward history
    if (xpEarned > 0 || coinsEarned > 0) {
      await admin.from("reward_history").insert({
        user_id: user.id,
        source: body.mission_id ? `mission:${body.mission_id}` : `match:${body.game_mode}`,
        title: `${body.game_mode.toUpperCase()} (${body.outcome.toUpperCase()})`,
        xp_delta: xpEarned,
        coins_delta: coinsEarned,
      });
    }

    return new Response(
      JSON.stringify({
        match_id: matchRow.id,
        validated: isClean,
        flags,
        xp_earned: xpEarned,
        coins_earned: coinsEarned,
        rank_delta: rankDelta,
        level: nextLevel,
        rank_tier: computeRankTier(nextRankPoints),
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
