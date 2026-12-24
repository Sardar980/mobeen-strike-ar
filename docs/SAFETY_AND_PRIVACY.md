# Safety, Permissions & Camera Privacy Policy — Mobeen Strike AR

**Created & Developed by Sardar Mobeen**

## Android Permissions Audit
`AndroidManifest.xml` requests **only** the minimal permissions strictly needed for core gameplay:

| Permission | Required For | Notes |
|---|---|---|
| `android.permission.CAMERA` | Live AR camera background & real-time on-device cover estimation | Requested at runtime only when starting AR gameplay or Compatibility Check. Declining falls back cleanly to Non-AR Practice Arena. |
| `android.permission.INTERNET` | Optional Supabase Cloud Auth, Realtime Multiplayer, Stats Sync | Game remains playable locally in Guest / Practice / LAN modes without internet. |
| `android.permission.ACCESS_NETWORK_STATE` | Connection & reconnection state monitoring | Standard Android network check. |
| `android.permission.ACCESS_WIFI_STATE` | Local Wi-Fi / Hotspot LAN multiplayer IP & NSD discovery | Used only for local LAN room hosting/joining. |
| `android.permission.VIBRATE` | Optional tactile haptic feedback | Toggleable in Settings. |

**Explicitly NOT requested:** No `RECORD_AUDIO` (microphone), no `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`, no contacts, no external storage reads/writes.

## Camera Privacy Guarantee
- The native CameraX feed stays **100% on-device** inside the Android `PreviewView` and ephemeral in-memory `ImageAnalysis` YUV luminance buffers.
- No camera frame is ever saved to disk, recorded to video, or transmitted over the network.

## Safe Play Guidelines
- Play stationary in a well-lit, clear indoor or safe area.
- Never run, jump, or walk blindly while looking through the AR camera.
- Keep private rooms protected with room codes and optional passwords.
- Lobby chat is safe text-only with markup stripping and content filtering, plus in-app **Block** and **Report** tools.
- All weapons (Energy Pistol, Plasma Rifle, Laser SMG, Energy Shotgun, Precision Blaster, Heavy Cannon, Dual Blasters) are **100% fictional futuristic energy blasters** with zero real-world firearm functionality.
