package com.sardarmobeen.mobeenstrikear

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.View
import android.webkit.ConsoleMessage
import android.webkit.PermissionRequest
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.browser.customtabs.CustomTabsIntent
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject

/**
 * MainActivity — Mobeen Strike AR (v2.0 3D Edition)
 * Created & Developed by Sardar Mobeen
 */
class MainActivity : AppCompatActivity() {

    private lateinit var previewView: PreviewView
    private lateinit var webView: WebView
    private lateinit var arCoreController: ArCoreController
    private lateinit var capabilityChecker: DeviceCapabilityChecker
    private lateinit var cameraController: CameraController
    private lateinit var sensorTracker: SensorTracker
    private lateinit var lanManager: LocalLanManager

    private var resumeCameraOnForeground = false
    private var lastCameraQuality = "medium"
    private var webPageLoaded = false
    private var pendingOAuthUrl: String? = null

    private val cameraPermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            arCoreController.probeCapabilities(forceRefresh = true)
            dispatchToJs(
                "native:cameraPermission",
                JSONObject().put("granted", granted)
            )
            if (granted && resumeCameraOnForeground) {
                cameraController.startCamera(lastCameraQuality)
            } else if (!granted) {
                resumeCameraOnForeground = false
                dispatchToJs(
                    "native:cameraState",
                    JSONObject()
                        .put("state", "permission_denied")
                        .put("error", "Camera permission denied — Non-AR Fallback active")
                )
            }
        }

    private val microphonePermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            dispatchToJs(
                "native:microphonePermission",
                JSONObject().put("granted", granted)
            )
        }

    private val locationPermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            dispatchToJs(
                "native:locationPermission",
                JSONObject().put("granted", granted)
            )
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        enableEdgeToEdgeSafeArea()

        previewView = findViewById(R.id.cameraPreviewView)
        webView = findViewById(R.id.gameWebView)

        arCoreController = ArCoreController(this)
        capabilityChecker = DeviceCapabilityChecker(this, arCoreController)

        cameraController = CameraController(
            context = this,
            lifecycleOwner = this,
            previewView = previewView,
            onCoverFrame = { coverJson ->
                dispatchToJs("native:coverFrame", coverJson)
            },
            onCameraStateChanged = { state, error ->
                val payload = JSONObject().put("state", state)
                if (error != null) payload.put("error", error)
                dispatchToJs("native:cameraState", payload)
            }
        )

        sensorTracker = SensorTracker(this) { yaw, pitch, roll ->
            dispatchToJs(
                "native:sensor",
                JSONObject()
                    .put("yaw", yaw)
                    .put("pitch", pitch)
                    .put("roll", roll)
            )
        }

        lanManager = LocalLanManager(this) { eventType, payload ->
            dispatchToJs("native:lan:$eventType", payload)
        }

        setupWebView()
        handleOAuthIntent(intent)
    }

    private fun enableEdgeToEdgeSafeArea() {
        WindowCompat.setDecorFitsSystemWindows(window, false)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes.layoutInDisplayCutoutMode =
                android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        }
        val root = findViewById<View>(R.id.rootContainer)
        // CRITICAL v7.0 FIX: Keep rootContainer padding at 0 so CameraX PreviewView & WebGL Canvas
        // ALWAYS fill 100% edge-to-edge fullscreen (never half-screen or boxed in black borders).
        // Pass display cutout insets to WebView CSS variables so only HUD buttons dodge notches.
        root.setPadding(0, 0, 0, 0)
        ViewCompat.setOnApplyWindowInsetsListener(root) { _, insets ->
            val cut = insets.getInsets(WindowInsetsCompat.Type.displayCutout())
            val density = resources.displayMetrics.density.coerceAtLeast(1f)
            val l = (cut.left / density).toInt()
            val t = (cut.top / density).toInt()
            val r = (cut.right / density).toInt()
            val b = (cut.bottom / density).toInt()
            if (webPageLoaded) {
                webView.post {
                    webView.evaluateJavascript(
                        "document.documentElement.style.setProperty('--safe-left','${l}px');" +
                        "document.documentElement.style.setProperty('--safe-top','${t}px');" +
                        "document.documentElement.style.setProperty('--safe-right','${r}px');" +
                        "document.documentElement.style.setProperty('--safe-bottom','${b}px');",
                        null
                    )
                }
            }
            insets
        }
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = false
        controller.isAppearanceLightNavigationBars = false
        controller.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        controller.hide(WindowInsetsCompat.Type.systemBars())
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun setupWebView() {
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.setBackgroundColor(Color.TRANSPARENT)
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = false
            cacheMode = WebSettings.LOAD_DEFAULT
            mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        webView.addJavascriptInterface(
            AndroidBridge(this, capabilityChecker, lanManager),
            "MobeenNative"
        )

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val uri = request.url
                if (uri.scheme == "com.sardarmobeen.mobeenstrikear") {
                    deliverOAuthCallback(uri.toString())
                    return true
                }
                return false
            }

            override fun onPageFinished(view: WebView, url: String) {
                super.onPageFinished(view, url)
                webPageLoaded = true
                pendingOAuthUrl?.let { pending ->
                    pendingOAuthUrl = null
                    deliverOAuthCallback(pending)
                }
                pendingRoomCode?.let { code ->
                    pendingRoomCode = null
                    deliverRoomInvite(code)
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(request: PermissionRequest) {
                runOnUiThread {
                    val requestedAudioOnly = request.resources.all { it == PermissionRequest.RESOURCE_AUDIO_CAPTURE }
                    if (requestedAudioOnly && hasMicrophonePermission()) {
                        request.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE))
                    } else {
                        request.deny()
                    }
                }
            }

            override fun onConsoleMessage(consoleMessage: ConsoleMessage): Boolean = true
        }

        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleOAuthIntent(intent)
    }

    private fun handleOAuthIntent(intent: Intent?) {
        val data: Uri = intent?.data ?: return
        if (data.scheme == "com.sardarmobeen.mobeenstrikear") {
            if (data.host == "room") {
                val code = data.pathSegments.firstOrNull()?.uppercase() ?: data.getQueryParameter("code")?.uppercase()
                if (!code.isNullOrBlank()) {
                    deliverRoomInvite(code)
                }
            } else {
                deliverOAuthCallback(data.toString())
            }
            return
        }
        if (data.scheme == "https" && data.host == "mobeen-strike-ar.vercel.app") {
            val joinParam = data.getQueryParameter("join")?.trim()?.uppercase()
            if (!joinParam.isNullOrBlank()) {
                deliverRoomInvite(joinParam)
                return
            }
            val path = data.path ?: ""
            if (path.startsWith("/room/")) {
                val code = data.pathSegments.getOrNull(1)?.trim()?.uppercase()
                if (!code.isNullOrBlank()) {
                    deliverRoomInvite(code)
                    return
                }
            }
            if (path.startsWith("/auth") || data.getQueryParameter("code") != null || data.getQueryParameter("token_hash") != null || data.fragment?.contains("access_token=") == true) {
                deliverOAuthCallback(data.toString())
            }
        }
    }

    private var pendingRoomCode: String? = null

    private fun deliverRoomInvite(code: String) {
        if (!webPageLoaded) {
            pendingRoomCode = code
            return
        }
        webView.postDelayed({
            dispatchToJs("native:roomInvite", JSONObject().put("roomCode", code))
        }, 250L)
    }

    private fun deliverOAuthCallback(callbackUrl: String) {
        if (!webPageLoaded) {
            pendingOAuthUrl = callbackUrl
            return
        }
        webView.postDelayed({
            dispatchToJs("native:oauthCallback", JSONObject().put("url", callbackUrl))
        }, 250L)
    }

    fun applyOrientationMode(mode: String) {
        runOnUiThread {
            val controller = WindowInsetsControllerCompat(window, window.decorView)
            when (mode) {
                "gameplay_landscape" -> {
                    requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                    controller.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                    controller.hide(WindowInsetsCompat.Type.systemBars())
                }
                "portrait_menu" -> {
                    requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
                    controller.show(WindowInsetsCompat.Type.systemBars())
                }
                else -> {
                    // AAA Mobile Shooter default: smooth bidirectional sensor landscape across all screens
                    requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                    controller.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                    controller.hide(WindowInsetsCompat.Type.systemBars())
                }
            }
        }
    }

    fun openShareInviteSheet(message: String, preferWhatsApp: Boolean) {
        runOnUiThread {
            try {
                if (preferWhatsApp) {
                    val waIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        setPackage("com.whatsapp")
                        putExtra(Intent.EXTRA_TEXT, message)
                    }
                    if (waIntent.resolveActivity(packageManager) != null) {
                        startActivity(waIntent)
                        return@runOnUiThread
                    }
                }
                val shareIntent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, "Mobeen Strike AR — Squad Match Invite")
                    putExtra(Intent.EXTRA_TEXT, message)
                }
                startActivity(Intent.createChooser(shareIntent, "Invite Friend via WhatsApp or App"))
            } catch (_: Exception) {
            }
        }
    }

    override fun onConfigurationChanged(newConfig: android.content.res.Configuration) {
        super.onConfigurationChanged(newConfig)
        cameraController.onDisplayRotationChanged()
        val isLand = newConfig.orientation == android.content.res.Configuration.ORIENTATION_LANDSCAPE
        webView.postDelayed({
            cameraController.onDisplayRotationChanged()
            dispatchToJs(
                "native:orientationChanged",
                JSONObject()
                    .put("orientation", if (isLand) "landscape" else "portrait")
                    .put("screenWidthDp", newConfig.screenWidthDp)
                    .put("screenHeightDp", newConfig.screenHeightDp)
            )
        }, 80L)
    }

    fun hasCameraPermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
    }

    fun requestCameraPermissionFromJs() {
        runOnUiThread {
            if (hasCameraPermission()) {
                dispatchToJs("native:cameraPermission", JSONObject().put("granted", true))
            } else {
                cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
            }
        }
    }

    fun hasMicrophonePermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
    }

    fun requestMicrophonePermissionFromJs() {
        runOnUiThread {
            if (hasMicrophonePermission()) {
                dispatchToJs("native:microphonePermission", JSONObject().put("granted", true))
            } else {
                microphonePermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
            }
        }
    }

    fun hasLocationPermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.ACCESS_COARSE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED
    }

    fun requestLocationPermissionFromJs() {
        runOnUiThread {
            if (hasLocationPermission()) {
                dispatchToJs("native:locationPermission", JSONObject().put("granted", true))
            } else {
                locationPermissionLauncher.launch(Manifest.permission.ACCESS_COARSE_LOCATION)
            }
        }
    }

    fun openSystemAppSettings() {
        runOnUiThread {
            try {
                val intent = Intent(
                    android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.fromParts("package", packageName, null)
                )
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                startActivity(intent)
            } catch (_: Exception) {
            }
        }
    }

    fun recenterNativeAr() {
        arCoreController.recenterOrigin()
        dispatchToJs(
            "native:arPose",
            arCoreController.buildPosePayload(0f, 0f, 0f, 0f, 0f, 0f, 1f, "TRACKING", 1)
        )
    }

    fun startNativeCamera(quality: String) {
        lastCameraQuality = quality
        resumeCameraOnForeground = true
        runOnUiThread {
            if (hasCameraPermission()) {
                cameraController.startCamera(quality)
            } else {
                cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
            }
        }
    }

    fun stopNativeCamera() {
        resumeCameraOnForeground = false
        runOnUiThread {
            cameraController.stopCamera()
        }
    }

    fun setNativeCameraQuality(quality: String) {
        lastCameraQuality = quality
        runOnUiThread {
            cameraController.setQuality(quality)
        }
    }

    fun startNativeSensors() {
        runOnUiThread { sensorTracker.start() }
    }

    fun stopNativeSensors() {
        runOnUiThread { sensorTracker.stop() }
    }

    private var lastHapticMs: Long = 0L

    fun hasHapticsHardware(): Boolean {
        return try {
            val vibrator: Vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                val vm = getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
                vm.defaultVibrator
            } else {
                @Suppress("DEPRECATION")
                getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            }
            vibrator.hasVibrator()
        } catch (_: Exception) {
            false
        }
    }

    fun triggerNativeHaptic(pattern: String, intensity: Float = 0.72f) {
        try {
            val clampedIntensity = intensity.coerceIn(0.15f, 1.0f)
            val now = System.currentTimeMillis()
            val isPriorityEvent = pattern == "death" || pattern == "explosion" || pattern == "heavy_damage"
            // Prevent continuous unnecessary buzzing on rapid fire while never dropping priority impacts
            if (!isPriorityEvent && now - lastHapticMs < 48L) return
            lastHapticMs = now

            val vibrator: Vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                val vm = getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
                vm.defaultVibrator
            } else {
                @Suppress("DEPRECATION")
                getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            }
            if (!vibrator.hasVibrator()) return

            val supportsAmp = vibrator.hasAmplitudeControl()
            fun amp(base: Int): Int {
                if (!supportsAmp) return VibrationEffect.DEFAULT_AMPLITUDE
                return (base * clampedIntensity).toInt().coerceIn(18, 255)
            }
            fun wave(timings: LongArray, amps: IntArray): VibrationEffect {
                return if (supportsAmp) {
                    val scaled = IntArray(amps.size) { i ->
                        if (amps[i] == 0) 0 else (amps[i] * clampedIntensity).toInt().coerceIn(20, 255)
                    }
                    VibrationEffect.createWaveform(timings, scaled, -1)
                } else {
                    VibrationEffect.createWaveform(timings, -1)
                }
            }

            val effect = when (pattern) {
                "fire" -> VibrationEffect.createOneShot(16, amp(105))
                "heavy_fire" -> VibrationEffect.createOneShot(36, amp(195))
                "hit" -> VibrationEffect.createOneShot(22, amp(145))
                "bullet_hit", "damage" -> wave(longArrayOf(0, 42, 28, 56), intArrayOf(0, 175, 0, 200))
                "heavy_damage" -> wave(longArrayOf(0, 68, 30, 92), intArrayOf(0, 235, 0, 255))
                "explosion" -> wave(longArrayOf(0, 95, 35, 72, 28, 45), intArrayOf(0, 255, 0, 215, 0, 145))
                "death" -> wave(longArrayOf(0, 115, 45, 85, 40, 55), intArrayOf(0, 255, 0, 195, 0, 120))
                "kill" -> wave(longArrayOf(0, 24, 24, 46), intArrayOf(0, 140, 0, 190))
                else -> VibrationEffect.createOneShot(12, amp(72))
            }
            vibrator.vibrate(effect)
        } catch (_: Exception) {
        }
    }

    fun openOAuthCustomTab(url: String) {
        runOnUiThread {
            try {
                val customTabs = CustomTabsIntent.Builder()
                    .setShowTitle(true)
                    .build()
                customTabs.launchUrl(this, Uri.parse(url))
            } catch (_: Exception) {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                } catch (_: Exception) {
                }
            }
        }
    }

    fun getMaxRefreshRateHz(): Int {
        return try {
            val disp = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) display else @Suppress("DEPRECATION") windowManager.defaultDisplay
            val maxMode = disp?.supportedModes?.maxOfOrNull { it.refreshRate.toInt() }
            val active = disp?.refreshRate?.toInt() ?: 60
            maxOf(60, maxMode ?: active)
        } catch (_: Exception) {
            60
        }
    }

    fun clearNativeCache(): Boolean {
        return try {
            runOnUiThread {
                webView.clearCache(true)
            }
            cacheDir.deleteRecursively()
            true
        } catch (_: Exception) {
            false
        }
    }

    private fun dispatchToJs(eventName: String, payload: JSONObject) {
        val safeName = JSONObject.quote(eventName)
        val json = payload.toString()
        val js = "window.dispatchEvent(new CustomEvent($safeName,{detail:$json}));"
        webView.post {
            webView.evaluateJavascript(js, null)
        }
    }

    override fun onPause() {
        super.onPause()
        sensorTracker.stop()
        if (cameraController.isCameraRunning()) {
            cameraController.stopCamera()
        }
    }

    override fun onResume() {
        super.onResume()
        if (webPageLoaded) {
            dispatchToJs("native:appResumed", JSONObject().put("ts", System.currentTimeMillis()))
        }
        if (resumeCameraOnForeground && hasCameraPermission()) {
            cameraController.startCamera(lastCameraQuality)
            sensorTracker.start()
        }
    }

    override fun onDestroy() {
        sensorTracker.stop()
        cameraController.shutdown()
        lanManager.stopAll()
        webView.destroy()
        super.onDestroy()
    }
}
