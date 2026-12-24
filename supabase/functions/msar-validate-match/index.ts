import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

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
  return Math.max(1, Math.floor(Math.sqrt(Math.max(0, xp) / 180)) + 1);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing Authorization header" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const userClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authHeader } } });
    const { data: { user }, error: userErr } = await userClient.auth.getUser();
    if (userErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const body = await req.json();
    const admin = createClient(supabaseUrl, serviceRoleKey);

    // Duplicate-reward nonce check
    const nonce = body.client_match_nonce ? String(body.client_match_nonce).slice(0, 80) : null;
    if (nonce) {
      const { data: dup } = await admin.from("msar_matches").select("id").eq("client_match_nonce", nonce).maybeSingle();
      if (dup) {
        return new Response(JSON.stringify({ error: "Duplicate match submission rejected", match_id: dup.id, duplicate: true }), { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }

    // Room membership authorization check when room_id is provided
    const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const roomId = body.room_id && uuidRe.test(String(body.room_id)) ? String(body.room_id) : null;
    if (roomId) {
      const { data: membership } = await admin
        .from("msar_room_participants")
        .select("user_id")
        .eq("room_id", roomId)
        .eq("user_id", user.id)
        .maybeSingle();
      if (!membership) {
        return new Response(JSON.stringify({ error: "Unauthorized: you are not a verified participant of this room" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }

    const flags: string[] = [];
    const duration = Math.max(1, Math.min(3600, Math.round(Number(body.duration_seconds) || 0)));
    const kills = Math.max(0, Math.min(250, Math.round(Number(body.kills) || 0)));
    const deaths = Math.max(0, Math.min(250, Math.round(Number(body.deaths) || 0)));
    const shotsFired = Math.max(0, Math.min(20000, Math.round(Number(body.shots_fired) || 0)));
    const shotsHit = Math.max(0, Math.min(shotsFired, Math.round(Number(body.shots_hit) || 0)));
    const precisionHits = Math.max(0, Math.min(shotsHit, Math.round(Number(body.precision_hits) || 0)));
    const damageDealt = Math.max(0, Math.min(250000, Math.round(Number(body.damage_dealt) || 0)));

    if (duration >= 10 && kills / duration > 2.5) flags.push("excessive_kill_rate");
    if (shotsHit > 0 && damageDealt / shotsHit > 650) flags.push("excessive_damage_per_hit");
    if (duration >= 5 && shotsFired / duration > 30) flags.push("excessive_fire_rate");

    const isClean = flags.length === 0;
    const accuracy = shotsFired > 0 ? Number(((shotsHit / shotsFired) * 100).toFixed(2)) : 0;
    const outcome = body.outcome === "win" || body.outcome === "loss" || body.outcome === "draw" ? body.outcome : "loss";

    const rawXp = (outcome === "win" ? 180 : outcome === "draw" ? 95 : 55) + kills * 24 + precisionHits * 12 + (Number(body.waves_cleared) || 0) * 40 + (body.boss_defeated ? 180 : 0);
    const rawCoins = (outcome === "win" ? 95 : outcome === "draw" ? 50 : 30) + kills * 10 + (Number(body.waves_cleared) || 0) * 20 + (body.boss_defeated ? 150 : 0);
    const xpEarned = isClean ? Math.min(2000, rawXp) : 0;
    const coinsEarned = isClean ? Math.min(1000, rawCoins) : 0;
    const bpXpEarned = isClean ? Math.min(600, Math.round(xpEarned * 0.65)) : 0;
    const rankDelta = !isClean ? 0 : (body.is_ranked || body.is_multiplayer) ? (outcome === "win" ? 30 + Math.min(15, kills) : outcome === "draw" ? 6 : -16) : (outcome === "win" ? 10 : 0);

    const { data: matchRow, error: matchErr } = await admin.from("msar_matches").insert({
      client_match_nonce: nonce,
      room_id: body.room_id || null,
      game_mode: String(body.game_mode || "solo").slice(0, 40),
      is_multiplayer: Boolean(body.is_multiplayer),
      is_ranked: Boolean(body.is_ranked),
      ar_mode: String(body.ar_mode || "estimated_vision"),
      duration_seconds: duration,
      winner_user_id: outcome === "win" ? user.id : null,
      server_validated: isClean,
      validation_notes: flags.length ? `Flagged: ${flags.join(", ")}` : "Validated clean",
      metadata: { mission_id: body.mission_id || null, waves_cleared: body.waves_cleared || 0, boss_defeated: Boolean(body.boss_defeated) },
    }).select("id").single();

    if (matchErr || !matchRow) throw new Error(matchErr?.message || "Match insert failed");

    await admin.from("msar_match_participants").insert({
      match_id: matchRow.id, user_id: user.id, team: "alpha", outcome,
      kills, deaths, shots_fired: shotsFired, shots_hit: shotsHit, precision_hits: precisionHits,
      accuracy, damage_dealt: damageDealt, xp_earned: xpEarned, coins_earned: coinsEarned,
      rank_delta: rankDelta, opponents: Array.isArray(body.opponents) ? body.opponents.slice(0, 12) : [],
    });

    const { data: profile } = await admin.from("msar_profiles").select("*").eq("id", user.id).maybeSingle();
    if (profile) {
      const nextXp = Number(profile.xp) + xpEarned;
      const nextBpXp = Number(profile.battle_pass_xp || 0) + bpXpEarned;
      const nextBpTier = Math.min(30, Math.floor(nextBpXp / 450) + 1);
      const nextCoins = Number(profile.coins) + coinsEarned;
      const nextRank = Math.max(0, Number(profile.rank_points) + rankDelta);
      const nextStreak = outcome === "win" ? Number(profile.win_streak) + 1 : 0;

      await admin.from("msar_profiles").update({
        xp: nextXp, level: computeLevelFromXp(nextXp), coins: nextCoins,
        battle_pass_xp: nextBpXp, battle_pass_tier: nextBpTier,
        rank_points: nextRank, rank_tier: computeRankTier(nextRank),
        wins: Number(profile.wins) + (outcome === "win" ? 1 : 0),
        losses: Number(profile.losses) + (outcome === "loss" ? 1 : 0),
        draws: Number(profile.draws) + (outcome === "draw" ? 1 : 0),
        matches_played: Number(profile.matches_played) + 1,
        kills: Number(profile.kills) + kills, deaths: Number(profile.deaths) + deaths,
        shots_fired: Number(profile.shots_fired) + shotsFired, shots_hit: Number(profile.shots_hit) + shotsHit,
        precision_hits: Number(profile.precision_hits) + precisionHits,
        win_streak: nextStreak, best_win_streak: Math.max(Number(profile.best_win_streak), nextStreak),
        total_play_seconds: Number(profile.total_play_seconds) + duration,
        updated_at: new Date().toISOString(),
      }).eq("id", user.id);

      if (profile.squad_id && isClean) {
        const { data: sq } = await admin.from("msar_squads").select("total_xp, total_wins, total_matches").eq("id", profile.squad_id).maybeSingle();
        if (sq) {
          await admin.from("msar_squads").update({
            total_xp: Number(sq.total_xp) + xpEarned,
            total_wins: Number(sq.total_wins) + (outcome === "win" ? 1 : 0),
            total_matches: Number(sq.total_matches) + 1,
          }).eq("id", profile.squad_id);
        }
      }
    }

    if (body.mission_id && isClean) {
      const stars = Math.max(0, Math.min(3, Number(body.mission_stars) || (outcome === "win" ? 1 : 0)));
      const { data: existing } = await admin.from("msar_mission_progress").select("*").eq("user_id", user.id).eq("mission_id", body.mission_id).maybeSingle();
      await admin.from("msar_mission_progress").upsert({
        user_id: user.id, mission_id: body.mission_id,
        completed: Boolean(existing?.completed || outcome === "win"),
        stars: Math.max(Number(existing?.stars || 0), stars),
        best_score: Math.max(Number(existing?.best_score || 0), damageDealt + kills * 100),
        best_time_seconds: outcome === "win" ? (existing?.best_time_seconds ? Math.min(existing.best_time_seconds, duration) : duration) : existing?.best_time_seconds || null,
        attempts: Number(existing?.attempts || 0) + 1,
        last_played_at: new Date().toISOString(),
      }, { onConflict: "user_id,mission_id" });
    }

    if (xpEarned > 0 || coinsEarned > 0) {
      await admin.from("msar_reward_history").insert({
        user_id: user.id,
        source: body.mission_id ? `mission:${body.mission_id}` : `match:${body.game_mode}`,
        title: `${String(body.game_mode).toUpperCase()} (${outcome.toUpperCase()})`,
        xp_delta: xpEarned, coins_delta: coinsEarned,
      });
    }

    return new Response(JSON.stringify({
      match_id: matchRow.id, validated: isClean, flags,
      xp_earned: xpEarned, coins_earned: coinsEarned, bp_xp_earned: bpXpEarned, rank_delta: rankDelta,
    }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
