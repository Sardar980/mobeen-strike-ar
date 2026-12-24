package com.sardarmobeen.mobeenstrikear

import android.app.ActivityManager
import android.content.Context
import android.content.pm.PackageManager
import android.hardware.Sensor
import android.hardware.SensorManager
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraManager
import android.os.Build
import org.json.JSONObject

/**
 * Runtime hardware, Android version, camera, sensor, memory, and AR capability detector.
 * Designed to accurately classify low-end devices (e.g. Infinix Smart 9, Tecno, Redmi, Samsung A-series)
 * without claiming unsupported ARCore or depth occlusion capabilities.
 */
class DeviceCapabilityChecker(
    private val context: Context,
    private val arCoreController: ArCoreController
) {
    fun inspect(): JSONObject {
        val am = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val memInfo = ActivityManager.MemoryInfo()
        am.getMemoryInfo(memInfo)

        val totalRamMb = (memInfo.totalMem / (1024L * 1024L)).toInt()
        val availRamMb = (memInfo.availMem / (1024L * 1024L)).toInt()
        val isLowRamDevice = am.isLowRamDevice || totalRamMb <= 4200
        val cpuCores = Runtime.getRuntime().availableProcessors()

        val pm = context.packageManager
        val hasCamera = pm.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)
        val hasBackCamera = pm.hasSystemFeature(PackageManager.FEATURE_CAMERA)
        val cameraHardwareLevel = queryBackCameraHardwareLevel()

        val sm = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val hasGyroscope = sm.getDefaultSensor(Sensor.TYPE_GYROSCOPE) != null
        val hasRotationVector =
            sm.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR) != null ||
                sm.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR) != null
        val hasAccelerometer = sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) != null

        val arReport = arCoreController.probeCapabilities()
        val arCoreSupported = arReport.optBoolean("arCoreSupported", false)
        val depthSupported = arReport.optBoolean("depthSupported", false)

        val recommendedGraphics = when {
            isLowRamDevice || cpuCores <= 4 -> "low"
            totalRamMb <= 6500 -> "medium"
            else -> "high"
        }

        val recommendedFps = if (isLowRamDevice) 30 else 60

        val activeMode = when {
            !hasCamera -> "practice_fallback"
            arCoreSupported && depthSupported -> "arcore_depth"
            arCoreSupported -> "arcore_planes"
            else -> "estimated_vision"
        }

        val modeExplanation = when (activeMode) {
            "arcore_depth" -> "ARCore + Depth API confirmed. Real-world plane tracking and depth occlusion supported."
            "arcore_planes" -> "ARCore plane tracking supported; Depth API unavailable on this hardware. Using estimated cover overlay."
            "estimated_vision" -> "CameraX compatibility mode active (ARCore not supported on this device). Using live camera + sensor tracking + transparent estimated cover detection."
            else -> "No camera hardware detected. Running non-AR holographic practice arena fallback."
        }

        return JSONObject().apply {
            put("manufacturer", Build.MANUFACTURER)
            put("model", Build.MODEL)
            put("device", Build.DEVICE)
            put("androidVersion", Build.VERSION.RELEASE)
            put("sdkInt", Build.VERSION.SDK_INT)
            put("totalRamMb", totalRamMb)
            put("availableRamMb", availRamMb)
            put("isLowRamDevice", isLowRamDevice)
            put("cpuCores", cpuCores)
            put("hasCamera", hasCamera)
            put("hasBackCamera", hasBackCamera)
            put("cameraHardwareLevel", cameraHardwareLevel)
            put("hasGyroscope", hasGyroscope)
            put("hasRotationVector", hasRotationVector)
            put("hasAccelerometer", hasAccelerometer)
            put("arCoreSupported", arCoreSupported)
            put("arCoreStatus", arReport.optString("availability", "UNKNOWN"))
            put("depthSupported", depthSupported)
            put("recommendedArMode", activeMode)
            put("modeExplanation", modeExplanation)
            put("recommendedGraphics", recommendedGraphics)
            put("recommendedFps", recommendedFps)
            put("android12Plus", Build.VERSION.SDK_INT >= Build.VERSION_CODES.S)
        }
    }

    private fun queryBackCameraHardwareLevel(): String {
        return try {
            val cm = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager
            for (id in cm.cameraIdList) {
                val chars = cm.getCameraCharacteristics(id)
                val facing = chars.get(CameraCharacteristics.LENS_FACING)
                if (facing == CameraCharacteristics.LENS_FACING_BACK) {
                    return when (chars.get(CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL)) {
                        CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL_3 -> "LEVEL_3"
                        CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL_FULL -> "FULL"
                        CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL_LIMITED -> "LIMITED"
                        CameraCharacteristics.INFO_SUPPORTED_HARDWARE_LEVEL_LEGACY -> "LEGACY"
                        else -> "EXTERNAL_OR_UNKNOWN"
                    }
                }
            }
            "NONE"
        } catch (_: Exception) {
            "UNKNOWN"
        }
    }
}
