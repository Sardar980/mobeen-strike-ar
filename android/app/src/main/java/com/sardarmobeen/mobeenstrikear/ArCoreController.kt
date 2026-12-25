package com.sardarmobeen.mobeenstrikear

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import androidx.core.content.ContextCompat
import com.google.ar.core.ArCoreApk
import com.google.ar.core.Config
import com.google.ar.core.Session
import org.json.JSONObject

/**
 * Probes real Google ARCore availability and Depth API support at runtime.
 * Never claims ARCore or depth occlusion support on devices that do not report it.
 */
class ArCoreController(private val context: Context) {

    @Volatile
    private var cachedReport: JSONObject? = null

    fun probeCapabilities(forceRefresh: Boolean = false): JSONObject {
        if (!forceRefresh && cachedReport != null) {
            return JSONObject(cachedReport.toString())
        }

        val result = JSONObject()
        try {
            val availability = ArCoreApk.getInstance().checkAvailability(context)
            val isSupported = availability.isSupported
            val isInstalled = availability == ArCoreApk.Availability.SUPPORTED_INSTALLED
            val installNeeded = availability == ArCoreApk.Availability.SUPPORTED_NOT_INSTALLED ||
                availability == ArCoreApk.Availability.SUPPORTED_APK_TOO_OLD

            result.put("availability", availability.name)
            result.put("arCoreSupported", isSupported)
            result.put("arCoreInstalled", isInstalled)
            result.put("arCoreInstallNeeded", installNeeded)

            var depthSupported = false
            var instantPlacementSupported = false
            var anchorSupport = false

            // Only create a brief ARCore probe Session if ARCore is installed and camera permission is granted
            val hasCameraPerm = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED

            if (isInstalled && hasCameraPerm) {
                var probeSession: Session? = null
                try {
                    probeSession = Session(context)
                    val cfg = Config(probeSession).apply {
                        planeFindingMode = Config.PlaneFindingMode.HORIZONTAL_AND_VERTICAL
                        updateMode = Config.UpdateMode.LATEST_CAMERA_IMAGE
                    }
                    probeSession.configure(cfg)
                    depthSupported = probeSession.isDepthModeSupported(Config.DepthMode.AUTOMATIC)
                    instantPlacementSupported = true
                    anchorSupport = true
                } catch (_: Throwable) {
                    depthSupported = false
                    anchorSupport = false
                } finally {
                    try {
                        probeSession?.close()
                    } catch (_: Throwable) {
                    }
                }
            }

            result.put("depthSupported", depthSupported)
            result.put("planeDetectionSupported", isInstalled && anchorSupport)
            result.put("anchorSupport", anchorSupport)
            result.put("instantPlacementSupported", instantPlacementSupported)
            result.put(
                "occlusionMode",
                when {
                    depthSupported -> "CONFIRMED_ARCORE_DEPTH"
                    isInstalled && anchorSupport -> "CONFIRMED_ARCORE_PLANES"
                    else -> "ESTIMATED_VISION_COVER"
                }
            )
        } catch (t: Throwable) {
            result.put("availability", "UNSUPPORTED_OR_ERROR")
            result.put("arCoreSupported", false)
            result.put("arCoreInstalled", false)
            result.put("arCoreInstallNeeded", false)
            result.put("depthSupported", false)
            result.put("planeDetectionSupported", false)
            result.put("anchorSupport", false)
            result.put("occlusionMode", "ESTIMATED_VISION_COVER")
            result.put("error", t.message ?: "ARCore probe failed")
        }

        cachedReport = result
        return JSONObject(result.toString())
    }

    @Volatile
    private var originOffsetX = 0f
    @Volatile
    private var originOffsetY = 0f
    @Volatile
    private var originOffsetZ = 0f

    fun recenterOrigin(currentX: Float = 0f, currentY: Float = 0f, currentZ: Float = 0f) {
        originOffsetX = currentX
        originOffsetY = currentY
        originOffsetZ = currentZ
    }

    fun buildPosePayload(
        tx: Float,
        ty: Float,
        tz: Float,
        qx: Float,
        qy: Float,
        qz: Float,
        qw: Float,
        trackingState: String,
        planesDetected: Int
    ): JSONObject {
        return JSONObject()
            .put("tx", (tx - originOffsetX).toDouble())
            .put("ty", (ty - originOffsetY).toDouble())
            .put("tz", (tz - originOffsetZ).toDouble())
            .put("qx", qx.toDouble())
            .put("qy", qy.toDouble())
            .put("qz", qz.toDouble())
            .put("qw", qw.toDouble())
            .put("trackingState", trackingState)
            .put("planesDetected", planesDetected)
    }
}
