package com.sardarmobeen.mobeenstrikear

import android.webkit.JavascriptInterface
import org.json.JSONObject

/**
 * Typed JavaScript bridge exposed to the HTML5/CSS3/TypeScript frontend as `window.MobeenNative`.
 * Provides real native Android camera control, ARCore capability probing, haptics,
 * Google OAuth Custom Tabs launch, local Wi-Fi/hotspot LAN multiplayer, and cache controls.
 */
class AndroidBridge(
    private val activity: MainActivity,
    private val capabilityChecker: DeviceCapabilityChecker,
    private val lanManager: LocalLanManager
) {
    @JavascriptInterface
    fun isNativeAndroid(): Boolean = true

    @JavascriptInterface
    fun getAppInfo(): String {
        return JSONObject().apply {
            put("appName", "Mobeen Strike AR")
            put("packageName", BuildConfig.APPLICATION_ID)
            put("versionName", BuildConfig.VERSION_NAME)
            put("versionCode", BuildConfig.VERSION_CODE)
            put("creator", "Created & Developed by Sardar Mobeen")
        }.toString()
    }

    @JavascriptInterface
    fun getBuildSupabaseConfig(): String {
        return JSONObject().apply {
            put("url", BuildConfig.SUPABASE_URL)
            put("anonKey", BuildConfig.SUPABASE_ANON_KEY)
        }.toString()
    }

    @JavascriptInterface
    fun getDeviceCapabilities(): String {
        return capabilityChecker.inspect().toString()
    }

    @JavascriptInterface
    fun hasCameraPermission(): Boolean {
        return activity.hasCameraPermission()
    }

    @JavascriptInterface
    fun requestCameraPermission() {
        activity.requestCameraPermissionFromJs()
    }

    @JavascriptInterface
    fun startCamera(quality: String) {
        activity.startNativeCamera(quality)
    }

    @JavascriptInterface
    fun stopCamera() {
        activity.stopNativeCamera()
    }

    @JavascriptInterface
    fun setCameraQuality(quality: String) {
        activity.setNativeCameraQuality(quality)
    }

    @JavascriptInterface
    fun startSensors() {
        activity.startNativeSensors()
    }

    @JavascriptInterface
    fun stopSensors() {
        activity.stopNativeSensors()
    }

    @JavascriptInterface
    fun triggerHaptic(pattern: String) {
        activity.triggerNativeHaptic(pattern, 0.72f)
    }

    @JavascriptInterface
    fun triggerHapticWithIntensity(pattern: String, intensity: Float) {
        activity.triggerNativeHaptic(pattern, intensity)
    }

    @JavascriptInterface
    fun hasHapticsHardware(): Boolean {
        return activity.hasHapticsHardware()
    }

    @JavascriptInterface
    fun openExternalAuthUrl(url: String) {
        activity.openOAuthCustomTab(url)
    }

    @JavascriptInterface
    fun getLocalIp(): String {
        return lanManager.getLocalIpAddress()
    }

    @JavascriptInterface
    fun startLanHost(roomCode: String, hostName: String, mode: String): String {
        return lanManager.startHost(roomCode, hostName, mode).toString()
    }

    @JavascriptInterface
    fun connectLanHost(hostIp: String, port: Int): String {
        return lanManager.connectToHost(hostIp, port).toString()
    }

    @JavascriptInterface
    fun sendLanMessage(jsonPayload: String): Boolean {
        return lanManager.sendMessage(jsonPayload)
    }

    @JavascriptInterface
    fun startLanDiscovery() {
        lanManager.startDiscovery()
    }

    @JavascriptInterface
    fun stopLan() {
        lanManager.stopAll()
    }

    @JavascriptInterface
    fun clearAppCache(): Boolean {
        return activity.clearNativeCache()
    }

    @JavascriptInterface
    fun setOrientationMode(mode: String) {
        activity.applyOrientationMode(mode)
    }

    @JavascriptInterface
    fun shareInvite(message: String, preferWhatsApp: Boolean) {
        activity.openShareInviteSheet(message, preferWhatsApp)
    }

    @JavascriptInterface
    fun hasMicrophonePermission(): Boolean {
        return activity.hasMicrophonePermission()
    }

    @JavascriptInterface
    fun requestMicrophonePermission() {
        activity.requestMicrophonePermissionFromJs()
    }

    @JavascriptInterface
    fun hasLocationPermission(): Boolean {
        return activity.hasLocationPermission()
    }

    @JavascriptInterface
    fun requestLocationPermission() {
        activity.requestLocationPermissionFromJs()
    }

    @JavascriptInterface
    fun openAppSettings() {
        activity.openSystemAppSettings()
    }

    @JavascriptInterface
    fun recenterAr() {
        activity.recenterNativeAr()
    }

    @JavascriptInterface
    fun getMaxRefreshRateHz(): Int {
        return activity.getMaxRefreshRateHz()
    }
}
