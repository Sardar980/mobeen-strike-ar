# Build & APK Signing Guide — Mobeen Strike AR

**Created & Developed by Sardar Mobeen**

---

## Architecture Choice Note (Native Android + CameraX + ARCore + HTML5/TS vs Unity)
- **Unity Editor** is not installed in the headless Linux build VM (`unity-editor` binary & Unity Android Build Support modules are absent).
- Per the mandatory **Final Additional Requirements**, Mobeen Strike AR is built as a **real native Android Kotlin application** (`CameraX` + `Google ARCore SDK 1.45.0` + `Android NSD LAN` + `SensorManager` + `Chrome Custom Tabs OAuth`) with a **premium HTML5/CSS3/TypeScript 3D AR engine and UI** layered transparently over the live camera preview via `WebViewAssetLoader`.
- This delivers a **real, signed, verified Android APK** built with Gradle 8.8 + Android SDK 35 (OpenJDK 21), fully compatible with Android 12–16 and optimized for low-end devices.

---

## Prerequisites
- **Node.js 22+** and **npm**
- **OpenJDK 17 or 21**
- **Android SDK** (`platforms;android-35`, `build-tools;35.0.0`, `platform-tools`)
- **Gradle 8.8**

---

## Build Steps

### 1. Build the HTML5/CSS3/TypeScript Game Engine & UI
```bash
cd game-web
npm install
npm test
npm run build
```
Vite outputs the production bundle directly to `android/app/src/main/assets/www/`.

### 2. Generate Your Production Release Keystore (First Time Only)
For security, private `.jks` keystores are gitignored. To sign your own Google Play release:
```bash
mkdir -p android/keystore
keytool -genkeypair -v \
  -keystore android/keystore/mobeen-strike-release.jks \
  -alias mobeenstrikear \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "YOUR_STRONG_STORE_PASS" \
  -keypass "YOUR_STRONG_KEY_PASS" \
  -dname "CN=Sardar Mobeen, OU=Mobeen Digital Solutions, O=Mobeen Strike AR, L=Islamabad, S=ICT, C=PK"
```
Configure `android/local.properties`:
```properties
sdk.dir=/opt/android-sdk
RELEASE_STORE_FILE=keystore/mobeen-strike-release.jks
RELEASE_STORE_PASSWORD=YOUR_STRONG_STORE_PASS
RELEASE_KEY_ALIAS=mobeenstrikear
RELEASE_KEY_PASSWORD=YOUR_STRONG_KEY_PASS
```

### 3. Run Android Unit Tests & Build Signed Release APK
```bash
cd android
gradle --no-daemon testDebugUnitTest assembleRelease
```
The signed APK is generated at:
`android/app/build/outputs/apk/release/app-release.apk`

### 4. Verify Signature & Manifest Integrity
```bash
/opt/android-sdk/build-tools/35.0.0/apksigner verify --verbose android/app/build/outputs/apk/release/app-release.apk
/opt/android-sdk/build-tools/35.0.0/aapt2 dump badging android/app/build/outputs/apk/release/app-release.apk
```
