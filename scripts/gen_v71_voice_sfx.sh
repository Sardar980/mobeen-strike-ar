#!/usr/bin/env bash
# Mobeen Strike AR v7.1 — Spoken Tactical Alerts ("Health is getting low!", "Reload!", "Enemy detected!") & RPG Rocket Launch SFX
set -euo pipefail

OUT_DIR="/home/antigravity/mobeen-strike-ar/game-web/public/audio"
TMP_DIR="/tmp/msar_v71_voice"
mkdir -p "$OUT_DIR" "$TMP_DIR"

declare -A ALERTS=(
  ["voice_low_health"]="Warning! Health is getting low! Take cover!"
  ["voice_reload_alert"]="Reload! Magazine empty!"
  ["voice_enemy_detected"]="Alert! Enemy detected on radar!"
)

for name in "${!ALERTS[@]}"; do
  phrase="${ALERTS[$name]}"
  raw="$TMP_DIR/${name}_raw.wav"
  out="$OUT_DIR/${name}.wav"
  espeak-ng -v en-us+m3 -s 152 -p 38 -a 190 -w "$raw" "$phrase"
  ffmpeg -y -hide_banner -loglevel error \
    -f lavfi -i "sine=frequency=1480:duration=0.045:sample_rate=44100" \
    -i "$raw" \
    -f lavfi -i "sine=frequency=1040:duration=0.04:sample_rate=44100" \
    -filter_complex "\
      [0:a]volume=0.16,aformat=channel_layouts=stereo[b1];\
      [1:a]aresample=44100,highpass=f=320,lowpass=f=3500,acompressor=threshold=-16dB:ratio=4:attack=5:release=60,aecho=0.8:0.7:24:0.20,volume=1.65,aformat=channel_layouts=stereo[v];\
      [2:a]volume=0.13,aformat=channel_layouts=stereo[b2];\
      [b1][v][b2]concat=n=3:v=0:a=1[out]" \
    -map "[out]" -c:a pcm_s16le -ar 44100 -ac 2 "$out"
done

# RPG Rocket Ignition Whoosh + Launch Tube Thump (Stereo 44.1kHz WAV)
ffmpeg -y -hide_banner -loglevel error \
  -f lavfi -i "sine=frequency=95:duration=0.22:sample_rate=44100" \
  -f lavfi -i "anoisesrc=color=brown:duration=1.65:sample_rate=44100" \
  -f lavfi -i "anoisesrc=color=pink:duration=1.45:sample_rate=44100" \
  -filter_complex "\
    [0:a]afade=t=out:st=0.02:d=0.20,volume=0.95[thump];\
    [1:a]lowpass=f=1100,highpass=f=65,afade=t=in:d=0.05,afade=t=out:st=0.55:d=1.1,volume=0.90[roar];\
    [2:a]bandpass=f=2400:width_type=h:w=1600,afade=t=in:d=0.08,afade=t=out:st=0.35:d=1.1,volume=0.55[hiss];\
    [thump][roar][hiss]amix=inputs=3:duration=longest:dropout_transition=0.2,acompressor=threshold=-12dB:ratio=3,aformat=channel_layouts=stereo[out]" \
  -map "[out]" -c:a pcm_s16le -ar 44100 -ac 2 "$OUT_DIR/sfx_weapon_rpg.wav"

rm -rf "$TMP_DIR"
ls -lh "$OUT_DIR"/voice_low_health.wav "$OUT_DIR"/voice_reload_alert.wav "$OUT_DIR"/voice_enemy_detected.wav "$OUT_DIR"/sfx_weapon_rpg.wav
echo "v7.1 Spoken Combat Alerts & RPG Launch SFX Generated!"
