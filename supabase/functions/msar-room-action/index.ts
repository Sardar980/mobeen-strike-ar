import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function fetchEnrichedParticipants(admin: ReturnType<typeof createClient>, roomId: string) {
  const { data: parts } = await admin
    .from("msar_room_participants")
    .select("user_id, team, is_ready, is_connected, joined_at, msar_profiles(username, player_code, avatar_id, online_status)")
    .eq("room_id", roomId)
    .order("joined_at", { ascending: true });

  return (parts || []).map((row: Record<string, unknown>) => {
    const prof = (row.msar_profiles || {}) as Record<string, unknown>;
    return {
      user_id: String(row.user_id),
      username: String(prof.username || "Striker"),
      player_code: String(prof.player_code || "MS-000000"),
      avatar_id: String(prof.avatar_id || "cyber_striker"),
      online_status: String(prof.online_status || "online"),
      team: String(row.team || "ffa"),
      is_ready: Boolean(row.is_ready),
      is_connected: Boolean(row.is_connected),
      ping_ms: 0,
    };
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return new Response(JSON.stringify({ error: "Missing Authorization" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const userClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authHeader } } });
    const { data: { user }, error: authErr } = await userClient.auth.getUser();
    if (authErr || !user) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });

    const body = await req.json();
    const action = String(body.action || "");
    const admin = createClient(supabaseUrl, serviceRoleKey);

    if (action === "join_by_code" || action === "request_join") {
      const code = String(body.room_code || "").trim().toUpperCase();
      const password = String(body.password || "");
      const asSpectator = Boolean(body.as_spectator);

      if (!code || code.length < 4) {
        return new Response(JSON.stringify({ error: "Invalid room code. Please enter the 6-character room code." }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      const { data: room } = await admin.from("msar_rooms").select("*").eq("room_code", code).maybeSingle();
      if (!room) {
        return new Response(JSON.stringify({ error: `Room code "${code}" does not exist or is invalid.` }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      if (room.status === "closed" || room.status === "completed") {
        return new Response(JSON.stringify({ error: "This room has already closed." }), { status: 410, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      if (room.expires_at && new Date(room.expires_at).getTime() < Date.now()) {
        await admin.from("msar_rooms").update({ status: "closed" }).eq("id", room.id);
        return new Response(JSON.stringify({ error: "This room has expired. Ask the host to create a new free room." }), { status: 410, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      if (room.password_hash) {
        const providedHash = await sha256Hex(`${room.room_code}:${password}`);
        if (providedHash !== room.password_hash) {
          return new Response(JSON.stringify({ error: "Incorrect room password." }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
      }

      const { data: alreadyPart } = await admin
        .from("msar_room_participants")
        .select("user_id")
        .eq("room_id", room.id)
        .eq("user_id", user.id)
        .maybeSingle();

      const { count } = await admin.from("msar_room_participants").select("*", { count: "exact", head: true }).eq("room_id", room.id).neq("team", "spectator");
      if (!alreadyPart && !asSpectator && (count || 0) >= room.max_players) {
        return new Response(JSON.stringify({ error: `This room is full (${count}/${room.max_players} players).` }), { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      // Free-for-All NEVER forces players into two teams!
      const isFfa = room.game_mode === "ffa";
      const defaultTeam = asSpectator ? "spectator" : isFfa ? "ffa" : (count || 0) % 2 === 0 ? "alpha" : "omega";

      if (!alreadyPart && room.require_host_approval && room.host_id !== user.id) {
        const { data: prof } = await admin.from("msar_profiles").select("username, player_code").eq("id", user.id).maybeSingle();
        const { data: existingReq } = await admin.from("msar_room_join_requests").select("*").eq("room_id", room.id).eq("requester_id", user.id).maybeSingle();

        if (existingReq?.status === "approved") {
          await admin.from("msar_room_participants").upsert({ room_id: room.id, user_id: user.id, team: existingReq.requested_team || defaultTeam, is_ready: false, is_connected: true }, { onConflict: "room_id,user_id" });
          const participants = await fetchEnrichedParticipants(admin, room.id);
          return new Response(JSON.stringify({ room, participants, approved: true }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
        if (existingReq?.status === "rejected") {
          return new Response(JSON.stringify({ error: "Your join request was declined by the room host.", rejected: true }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
        if (existingReq?.status === "pending") {
          return new Response(JSON.stringify({ pending_approval: true, room_id: room.id, room_code: room.room_code, message: "Waiting for host approval..." }), { status: 202, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }

        await admin.from("msar_room_join_requests").upsert({
          room_id: room.id,
          requester_id: user.id,
          requester_name: prof?.username || "Striker",
          requester_code: prof?.player_code || "MS-000000",
          requested_team: defaultTeam,
          status: "pending",
          updated_at: new Date().toISOString(),
        }, { onConflict: "room_id,requester_id" });
        return new Response(JSON.stringify({ pending_approval: true, room_id: room.id, room_code: room.room_code, message: "Join request sent — waiting for host to approve." }), { status: 202, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      await admin.from("msar_room_participants").upsert({ room_id: room.id, user_id: user.id, team: defaultTeam, is_ready: false, is_connected: true }, { onConflict: "room_id,user_id" });
      const participants = await fetchEnrichedParticipants(admin, room.id);
      return new Response(JSON.stringify({ room, participants, approved: true }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (action === "get_room_state") {
      const roomId = String(body.room_id || "");
      const { data: room } = await admin.from("msar_rooms").select("*").eq("id", roomId).maybeSingle();
      if (!room) return new Response(JSON.stringify({ error: "Room not found" }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const participants = await fetchEnrichedParticipants(admin, roomId);
      let pending_requests: unknown[] = [];
      if (room.host_id === user.id) {
        const { data: reqs } = await admin.from("msar_room_join_requests").select("*").eq("room_id", roomId).eq("status", "pending").order("created_at", { ascending: true });
        pending_requests = reqs || [];
      }
      return new Response(JSON.stringify({ room, participants, pending_requests }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (action === "start_match") {
      const roomId = String(body.room_id || "");
      const { data: room } = await admin.from("msar_rooms").select("id, host_id").eq("id", roomId).maybeSingle();
      if (!room) return new Response(JSON.stringify({ error: "Room not found" }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      if (room.host_id !== user.id) return new Response(JSON.stringify({ error: "Only the room host can start the match" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      await admin.from("msar_rooms").update({ status: "in_progress" }).eq("id", roomId);
      return new Response(JSON.stringify({ ok: true, status: "in_progress" }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (action === "respond_join_request") {
      const requestId = Number(body.request_id);
      const approve = Boolean(body.approve);
      const { data: jr } = await admin.from("msar_room_join_requests").select("*, msar_rooms(host_id, max_players)").eq("id", requestId).maybeSingle();
      if (!jr) return new Response(JSON.stringify({ error: "Join request not found" }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const roomMeta = jr.msar_rooms as { host_id?: string; max_players?: number } | null;
      if (roomMeta?.host_id !== user.id) return new Response(JSON.stringify({ error: "Only the room host can approve or reject requests" }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });

      if (approve) {
        const { count } = await admin.from("msar_room_participants").select("*", { count: "exact", head: true }).eq("room_id", jr.room_id).neq("team", "spectator");
        if ((count || 0) >= (roomMeta?.max_players || 24)) {
          return new Response(JSON.stringify({ error: "Room is already full" }), { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
      }

      await admin.from("msar_room_join_requests").update({ status: approve ? "approved" : "rejected", updated_at: new Date().toISOString() }).eq("id", requestId);
      if (approve) {
        await admin.from("msar_room_participants").upsert({ room_id: jr.room_id, user_id: jr.requester_id, team: jr.requested_team, is_ready: false, is_connected: true }, { onConflict: "room_id,user_id" });
      }
      const participants = await fetchEnrichedParticipants(admin, jr.room_id);
      return new Response(JSON.stringify({ ok: true, status: approve ? "approved" : "rejected", requester_id: jr.requester_id, participants }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (action === "transfer_host_or_close") {
      const roomId = String(body.room_id || "");
      const { data: room } = await admin.from("msar_rooms").select("id, host_id").eq("id", roomId).maybeSingle();
      if (!room) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      await admin.from("msar_room_participants").delete().eq("room_id", roomId).eq("user_id", user.id);
      if (room.host_id === user.id) {
        const { data: nextMembers } = await admin.from("msar_room_participants").select("user_id").eq("room_id", roomId).order("joined_at", { ascending: true }).limit(1);
        if (nextMembers && nextMembers.length > 0) {
          await admin.from("msar_rooms").update({ host_id: nextMembers[0].user_id }).eq("id", roomId);
          return new Response(JSON.stringify({ ok: true, new_host_id: nextMembers[0].user_id }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }
        await admin.from("msar_rooms").update({ status: "closed" }).eq("id", roomId);
      }
      return new Response(JSON.stringify({ ok: true, closed: true }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (action === "vote_rematch") {
      const roomId = String(body.room_id || "");
      const { data: room } = await admin.from("msar_rooms").select("id, rematch_votes").eq("id", roomId).maybeSingle();
      if (!room) return new Response(JSON.stringify({ error: "Room not found" }), { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      const votes = Array.from(new Set([...(room.rematch_votes || []), user.id]));
      await admin.from("msar_rooms").update({ rematch_votes: votes, status: "waiting" }).eq("id", roomId);
      return new Response(JSON.stringify({ rematch_votes: votes }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({ error: "Unsupported action" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
