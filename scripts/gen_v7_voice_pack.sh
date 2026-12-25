#!/usr/bin/env bash
# Mobeen Strike AR v7.0 — Original Tactical Radio Voice Callouts & Combat Foley Generator
# Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
set -euo pipefail

OUT_DIR="/home/antigravity/mobeen-strike-ar/game-web/public/audio"
TMP_DIR="/tmp/msar_v7_voice"
mkdir -p "$OUT_DIR" "$TMP_DIR"

declare -A CALLOUTS=(
  ["voice_enemy_spotted"]="Contact! Enemy spotted, sector clear to engage!"
  ["voice_taking_fire"]="Taking heavy fire! Hold position and return fire!"
  ["voice_reloading"]="Reloading! Cover my angle!"
  ["voice_cover_me"]="Cover me, pushing forward!"
  ["voice_need_backup"]="Need backup at my coordinates, over!"
  ["voice_moving"]="Moving to next tactical position!"
  ["voice_enemy_down"]="Target neutralized! Enemy down!"
  ["voice_player_eliminated"]="Operator down! Switching to tactical spectator feed."
  ["voice_team_move"]="Squad, move out! Advance on objective!"
  ["voice_victory"]="Mission accomplished! Tactical victory secured!"
  ["voice_defeat"]="Squad eliminated. Regroup and redeploy for next round."
)

for name in "${!CALLOUTS[@]}"; do
  phrase="${CALLOUTS[$name]}"
  raw="$TMP_DIR/${name}_raw.wav"
  out="$OUT_DIR/${name}.wav"
  # Crisp deep tactical commander voice via espeak-ng
  espeak-ng -v en-us+m3 -s 148 -p 36 -a 185 -w "$raw" "$phrase"
  # Military tactical comms radio bandpass + subtle compression + stereo ambience + radio squelch beep
  ffmpeg -y -hide_banner -loglevel error \
    -f lavfi -i "sine=frequency=1350:duration=0.045:sample_rate=44100" \
    -i "$raw" \
    -f lavfi -i "sine=frequency=980:duration=0.04:sample_rate=44100" \
    -filter_complex "\
      [0:a]volume=0.14,aformat=channel_layouts=stereo[b1];\
      [1:a]aresample=44100,highpass=f=320,lowpass=f=3400,acompressor=threshold=-16dB:ratio=4:attack=5:release=60,aecho=0.8:0.7:28:0.22,volume=1.6,aformat=channel_layouts=stereo[v];\
      [2:a]volume=0.12,aformat=channel_layouts=stereo[b2];\
      [b1][v][b2]concat=n=3:v=0:a=1[out]" \
    -map "[out]" -c:a pcm_s16le -ar 44100 -ac 2 "$out"
done

# 4 New Specialized Tactical Equipment Foley Stereo WAVs (Incendiary, Smoke Hiss, Sensor Beacon, Armor Break)
ffmpeg -y -hide_banner -loglevel error -f lavfi -i "anoisesrc=color=brown:duration=3.2:sample_rate=44100" \
  -af "lowpass=f=1800,highpass=f=120,tremolo=f=9:d=0.45,afade=t=in:d=0.15,afade=t=out:st=2.4:d=0.8,volume=0.85,aformat=channel_layouts=stereo" \
  -c:a pcm_s16le -ar 44100 -ac 2 "$OUT_DIR/sfx_incendiary.wav"

ffmpeg -y -hide_banner -loglevel error -f lavfi -i "anoisesrc=color=pink:duration=3.6:sample_rate=44100" \
  -af "bandpass=f=2200:width_type=h:w=1800,afade=t=in:d=0.25,afade=t=out:st=2.8:d=0.8,volume=0.72,aformat=channel_layouts=stereo" \
  -c:a pcm_s16le -ar 44100 -ac 2 "$OUT_DIR/sfx_smoke_hiss.wav"

ffmpeg -y -hide_banner -loglevel error -f lavfi -i "sine=frequency=1680:duration=2.0:sample_rate=44100" \
  -af "tremolo=f=3:d=0.95,aecho=0.8:0.8:160:0.45,afade=t=out:st=1.4:d=0.6,volume=0.55,aformat=channel_layouts=stereo" \
  -c:a pcm_s16le -ar 44100 -ac 2 "$OUT_DIR/sfx_beacon_ping.wav"

ffmpeg -y -hide_banner -loglevel error -f lavfi -i "anoisesrc=color=white:duration=0.75:sample_rate=44100" \
  -af "bandpass=f=1100:width_type=h:w=900,afade=t=out:st=0.05:d=0.7,volume=0.95,aformat=channel_layouts=stereo" \
  -c:a pcm_s16le -ar 44100 -ac 2 "$OUT_DIR/sfx_armor_break.wav"

rm -rf "$TMP_DIR"
ls -lh "$OUT_DIR"/voice_*.wav "$OUT_DIR"/sfx_incendiary.wav "$OUT_DIR"/sfx_smoke_hiss.wav "$OUT_DIR"/sfx_beacon_ping.wav "$OUT_DIR"/sfx_armor_break.wav
echo "V7 Voice Pack & Equipment Foley Generated Successfully!"
