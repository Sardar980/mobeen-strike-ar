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

            result.put("availability", availability.name)
            result.put("arCoreSupported", isSupported)
            result.put("arCoreInstalled", isInstalled)

            var depthSupported = false
            var instantPlacementSupported = false

            // Only create a brief ARCore probe Session if ARCore is installed and camera permission is granted
            val hasCameraPerm = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED

            if (isInstalled && hasCameraPerm) {
                var probeSession: Session? = null
                try {
                    probeSession = Session(context)
                    depthSupported = probeSession.isDepthModeSupported(Config.DepthMode.AUTOMATIC)
                    instantPlacementSupported = true
                } catch (_: Throwable) {
                    depthSupported = false
                } finally {
                    try {
                        probeSession?.close()
                    } catch (_: Throwable) {
                    }
                }
            }

            result.put("depthSupported", depthSupported)
            result.put("planeDetectionSupported", isSupported)
            result.put("instantPlacementSupported", instantPlacementSupported)
            result.put(
                "occlusionMode",
                when {
                    depthSupported -> "CONFIRMED_ARCORE_DEPTH"
                    isSupported -> "ESTIMATED_VISION_COVER"
                    else -> "ESTIMATED_VISION_COVER"
                }
            )
        } catch (t: Throwable) {
            result.put("availability", "UNSUPPORTED_OR_ERROR")
            result.put("arCoreSupported", false)
            result.put("arCoreInstalled", false)
            result.put("depthSupported", false)
            result.put("planeDetectionSupported", false)
            result.put("occlusionMode", "ESTIMATED_VISION_COVER")
            result.put("error", t.message ?: "ARCore probe failed")
        }

        cachedReport = result
        return JSONObject(result.toString())
    }
}
