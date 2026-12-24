// Mobeen Strike AR — Multiplayer Room Action Edge Function
// Created & Developed by Sardar Mobeen
// Handles private room password verification, join by room_code, and rematch voting safely.

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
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

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: authErr } = await userClient.auth.getUser();
    if (authErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const action = String(body.action || "");
    const admin = createClient(supabaseUrl, serviceRoleKey);

    if (action === "join_by_code") {
      const code = String(body.room_code || "").trim().toUpperCase();
      const password = String(body.password || "");
      const asSpectator = Boolean(body.as_spectator);

      const { data: room, error: roomErr } = await admin
        .from("multiplayer_rooms")
        .select("*")
        .eq("room_code", code)
        .in("status", ["waiting", "countdown", "in_progress"])
        .maybeSingle();

      if (roomErr || !room) {
        return new Response(JSON.stringify({ error: "Room not found or already closed" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (room.password_hash) {
        const providedHash = await sha256Hex(`${room.room_code}:${password}`);
        if (providedHash !== room.password_hash) {
          return new Response(JSON.stringify({ error: "Invalid room password" }), {
            status: 403,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
      }

      const { count } = await admin
        .from("room_participants")
        .select("*", { count: "exact", head: true })
        .eq("room_id", room.id)
        .neq("team", "spectator");

      if (!asSpectator && (count || 0) >= room.max_players) {
        return new Response(JSON.stringify({ error: "Room is full" }), {
          status: 409,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (asSpectator && !room.allow_spectators) {
        return new Response(JSON.stringify({ error: "Spectators disabled for this room" }), {
          status: 403,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const defaultTeam = asSpectator
        ? "spectator"
        : room.game_mode === "ffa"
        ? "ffa"
        : (count || 0) % 2 === 0
        ? "alpha"
        : "omega";

      await admin.from("room_participants").upsert(
        {
          room_id: room.id,
          user_id: user.id,
          team: defaultTeam,
          is_ready: false,
          is_connected: true,
        },
        { onConflict: "room_id,user_id" }
      );

      return new Response(JSON.stringify({ room }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "vote_rematch") {
      const roomId = String(body.room_id || "");
      const { data: room } = await admin
        .from("multiplayer_rooms")
        .select("id, rematch_votes")
        .eq("id", roomId)
        .single();
      if (!room) {
        return new Response(JSON.stringify({ error: "Room not found" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const votes = new Set<string>(room.rematch_votes || []);
      votes.add(user.id);
      const updatedVotes = Array.from(votes);
      await admin
        .from("multiplayer_rooms")
        .update({ rematch_votes: updatedVotes, status: "waiting" })
        .eq("id", roomId);

      return new Response(JSON.stringify({ rematch_votes: updatedVotes }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Unsupported room action" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
