package com.sardarmobeen.mobeenstrikear

import android.content.Context
import android.util.Size
import android.view.View
import androidx.camera.core.Camera
import androidx.camera.core.CameraSelector
import androidx.camera.core.FocusMeteringAction
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
import kotlin.math.abs

/**
 * Native CameraX controller providing:
 * 1) Sharp, crisp HD/Full-HD live rear camera preview with continuous AF/AE underneath transparent WebView HUD.
 * 2) Configurable low/medium/high quality presets for low-end devices (Infinix Smart 9, etc.).
 * 3) Real-time YUV luminance & edge-gradient foreground cover estimation (5x3 zones)
 *    always labeled transparently as ESTIMATED_VISION_COVER (not guaranteed ARCore depth).
 */
class CameraController(
    private val context: Context,
    private val lifecycleOwner: LifecycleOwner,
    private val previewView: PreviewView,
    private val onCoverFrame: (JSONObject) -> Unit,
    private val onCameraStateChanged: (String, String?) -> Unit
) {
    private var cameraProvider: ProcessCameraProvider? = null
    private var boundCamera: Camera? = null
    private var previewUseCase: Preview? = null
    private var analysisUseCase: ImageAnalysis? = null
    private val analysisExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private var isRunning = false
    private var quality: String = "high"
    private var lastAnalysisMs: Long = 0L

    fun setQuality(newQuality: String) {
        quality = when (newQuality.lowercase()) {
            "low", "medium", "high" -> newQuality.lowercase()
            else -> "high"
        }
        if (isRunning) {
            startCamera(quality)
        }
    }

    /**
     * Synchronizes CameraX Preview & ImageAnalysis target rotation immediately on portrait <-> landscape switches
     * so rear-camera framing never appears rotated or stretched after automatic gameplay landscape transition.
     */
    fun onDisplayRotationChanged() {
        previewView.post {
            val rotation = previewView.display?.rotation ?: return@post
            try {
                previewView.scaleType = PreviewView.ScaleType.FILL_CENTER
                previewUseCase?.targetRotation = rotation
                analysisUseCase?.targetRotation = rotation
                previewView.requestLayout()
                triggerSharpCenterFocus()
            } catch (_: Exception) {
            }
        }
    }

    private fun triggerSharpCenterFocus() {
        val cam = boundCamera ?: return
        try {
            val factory = previewView.meteringPointFactory
            val center = factory.createPoint(previewView.width * 0.5f, previewView.height * 0.5f)
            val action = FocusMeteringAction.Builder(
                center,
                FocusMeteringAction.FLAG_AF or FocusMeteringAction.FLAG_AE
            )
                .setAutoCancelDuration(4, TimeUnit.SECONDS)
                .build()
            cam.cameraControl.startFocusAndMetering(action)
            cam.cameraControl.setLinearZoom(0f)
        } catch (_: Exception) {
        }
    }

    fun startCamera(requestedQuality: String = quality) {
        quality = requestedQuality.lowercase()
        previewView.post {
            // COMPATIBLE (TextureView) + FILL_CENTER ensures full-screen edge-to-edge rear camera
            // composites transparently underneath WebView HUD across all Android GPUs & aspect ratios.
            previewView.implementationMode = PreviewView.ImplementationMode.COMPATIBLE
            previewView.scaleType = PreviewView.ScaleType.FILL_CENTER
            previewView.visibility = View.VISIBLE
            previewView.requestLayout()

            val providerFuture = ProcessCameraProvider.getInstance(context)
            providerFuture.addListener({
                try {
                    val provider = providerFuture.get()
                    cameraProvider = provider
                    bindUseCases(provider)
                    isRunning = true
                    onCameraStateChanged("active", null)
                } catch (e: Exception) {
                    isRunning = false
                    previewView.visibility = View.INVISIBLE
                    onCameraStateChanged("error", e.message ?: "Camera initialization failed")
                }
            }, ContextCompat.getMainExecutor(context))
        }
    }

    @Suppress("DEPRECATION")
    private fun bindUseCases(provider: ProcessCameraProvider) {
        provider.unbindAll()

        // Crisp HD / Full-HD preview resolution to prevent soft/blurry AR camera feeds
        val targetRes = when (quality) {
            "low" -> Size(960, 540)
            "medium" -> Size(1280, 720)
            else -> Size(1920, 1080)
        }
        val currentRotation = previewView.display?.rotation ?: android.view.Surface.ROTATION_0

        val preview = Preview.Builder()
            .setTargetResolution(targetRes)
            .setTargetRotation(currentRotation)
            .build()
            .also {
                it.setSurfaceProvider(previewView.surfaceProvider)
            }
        previewUseCase = preview

        val analysis = ImageAnalysis.Builder()
            .setTargetResolution(Size(160, 120))
            .setTargetRotation(currentRotation)
            .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
            .build()
        analysisUseCase = analysis

        analysis.setAnalyzer(analysisExecutor) { image ->
            analyzeCoverZones(image)
        }

        val selector = try {
            if (provider.hasCamera(CameraSelector.DEFAULT_BACK_CAMERA)) {
                CameraSelector.DEFAULT_BACK_CAMERA
            } else {
                CameraSelector.DEFAULT_FRONT_CAMERA
            }
        } catch (_: Exception) {
            CameraSelector.DEFAULT_BACK_CAMERA
        }

        boundCamera = provider.bindToLifecycle(lifecycleOwner, selector, preview, analysis)
        previewView.postDelayed({ triggerSharpCenterFocus() }, 350L)
    }

    /**
     * Lightweight real-time YUV luma/gradient cover estimator (runs at ~6 Hz to save battery on low-end CPUs).
     * Classifies 5x3 screen regions into likely cover types:
     * - "wall_or_large_surface": uniform flat surface with very low high-frequency edge variance & close shadow/proximity
     * - "furniture_edge": strong horizontal/vertical luminance edges indicating physical obstacle boundaries
     * - "soft_cloth_or_near_object": mid-low contrast smooth texture filling a large near-field region
     */
    private fun analyzeCoverZones(image: ImageProxy) {
        try {
            val now = System.currentTimeMillis()
            val minIntervalMs = if (quality == "low") 220L else 140L
            if (now - lastAnalysisMs < minIntervalMs) {
                return
            }
            lastAnalysisMs = now

            val yPlane = image.planes[0]
            val buffer = yPlane.buffer
            val rowStride = yPlane.rowStride
            val width = image.width
            val height = image.height
            if (width < 15 || height < 9) return

            val cols = 5
            val rows = 3
            val cellW = width / cols
            val cellH = height / rows

            val zones = JSONArray()
            var totalBrightness = 0L
            var totalSamples = 0
            var centerCoverStrength = 0.0
            var centerCoverType = "clear"

            for (r in 0 until rows) {
                for (c in 0 until cols) {
                    var sumLuma = 0L
                    var edgeSum = 0L
                    var samples = 0

                    val startX = c * cellW
                    val startY = r * cellH
                    val step = 4

                    var y = startY
                    while (y < startY + cellH - step) {
                        var x = startX
                        while (x < startX + cellW - step) {
                            val idx = y * rowStride + x
                            val idxR = y * rowStride + (x + step)
                            val idxD = (y + step) * rowStride + x
                            if (idxD < buffer.limit() && idxR < buffer.limit()) {
                                val l = buffer.get(idx).toInt() and 0xFF
                                val lr = buffer.get(idxR).toInt() and 0xFF
                                val ld = buffer.get(idxD).toInt() and 0xFF
                                sumLuma += l
                                edgeSum += abs(l - lr) + abs(l - ld)
                                samples++
                            }
                            x += step
                        }
                        y += step
                    }

                    if (samples == 0) continue
                    val avgLuma = sumLuma.toDouble() / samples
                    val avgEdge = edgeSum.toDouble() / samples
                    totalBrightness += sumLuma
                    totalSamples += samples

                    // Heuristic real-world cover classification (transparently marked estimated)
                    val (coverType, confidence) = when {
                        avgLuma < 42.0 && avgEdge < 10.0 -> "wall_or_large_surface" to 0.78
                        avgEdge > 26.0 -> "furniture_edge" to ((avgEdge / 65.0).coerceIn(0.35, 0.85))
                        avgEdge < 8.5 && avgLuma in 42.0..185.0 -> "soft_cloth_or_near_object" to 0.56
                        else -> "clear" to 0.0
                    }

                    if (r == 1 && c == 2) {
                        centerCoverStrength = confidence
                        centerCoverType = coverType
                    }

                    if (confidence >= 0.45) {
                        zones.put(
                            JSONObject().apply {
                                put("col", c)
                                put("row", r)
                                put("type", coverType)
                                put("confidence", Math.round(confidence * 100.0) / 100.0)
                            }
                        )
                    }
                }
            }

            val ambientBrightness = if (totalSamples > 0) (totalBrightness.toDouble() / totalSamples) else 128.0
            val payload = JSONObject().apply {
                put("mode", "ESTIMATED_VISION_COVER")
                put("ambientBrightness", Math.round(ambientBrightness))
                put("centerCoverType", centerCoverType)
                put("centerCoverStrength", Math.round(centerCoverStrength * 100.0) / 100.0)
                put("zones", zones)
            }
            onCoverFrame(payload)
        } catch (_: Exception) {
            // Keep camera pipeline resilient on low-end drivers
        } finally {
            image.close()
        }
    }

    fun stopCamera() {
        isRunning = false
        try {
            cameraProvider?.unbindAll()
        } catch (_: Exception) {
        }
        previewView.post {
            previewView.visibility = View.INVISIBLE
        }
        onCameraStateChanged("stopped", null)
    }

    fun isCameraRunning(): Boolean = isRunning

    fun shutdown() {
        stopCamera()
        analysisExecutor.shutdownNow()
    }
}
