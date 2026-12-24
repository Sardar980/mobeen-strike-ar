package com.sardarmobeen.mobeenstrikear

import android.content.Context
import android.net.nsd.NsdManager
import android.net.nsd.NsdServiceInfo
import org.json.JSONArray
import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.PrintWriter
import java.net.Inet4Address
import java.net.NetworkInterface
import java.net.ServerSocket
import java.net.Socket
import java.util.concurrent.CopyOnWriteArrayList
import java.util.concurrent.Executors

/**
 * Local Wi-Fi / Mobile Hotspot Multiplayer Manager.
 * Uses Android NsdManager (_mobeenstrike._tcp.) for automatic LAN discovery and an embedded
 * TCP JSON-line relay server so two or more phones on the same Wi-Fi/hotspot can battle without internet.
 */
class LocalLanManager(
    private val context: Context,
    private val onLanEvent: (String, JSONObject) -> Unit
) {
    private val serviceType = "_mobeenstrike._tcp."
    private val nsdManager: NsdManager? =
        context.getSystemService(Context.NSD_SERVICE) as? NsdManager
    private val executor = Executors.newCachedThreadPool()

    private var serverSocket: ServerSocket? = null
    private val hostClients = CopyOnWriteArrayList<PrintWriter>()
    private var clientSocket: Socket? = null
    private var clientWriter: PrintWriter? = null

    private var registrationListener: NsdManager.RegistrationListener? = null
    private var discoveryListener: NsdManager.DiscoveryListener? = null
    private val discoveredRooms = CopyOnWriteArrayList<JSONObject>()

    @Volatile
    private var isHostRunning = false

    @Volatile
    private var isClientConnected = false

    fun getLocalIpAddress(): String {
        try {
            val interfaces = NetworkInterface.getNetworkInterfaces()
            while (interfaces.hasMoreElements()) {
                val iface = interfaces.nextElement()
                if (!iface.isUp || iface.isLoopback) continue
                val addrs = iface.inetAddresses
                while (addrs.hasMoreElements()) {
                    val addr = addrs.nextElement()
                    if (addr is Inet4Address && !addr.isLoopbackAddress) {
                        return addr.hostAddress ?: "127.0.0.1"
                    }
                }
            }
        } catch (_: Exception) {
        }
        return "127.0.0.1"
    }

    fun startHost(roomCode: String, hostName: String, mode: String): JSONObject {
        stopAll()
        return try {
            val server = ServerSocket(0)
            serverSocket = server
            val port = server.localPort
            val ip = getLocalIpAddress()
            isHostRunning = true

            // Accept loop
            executor.execute {
                while (isHostRunning && !server.isClosed) {
                    try {
                        val socket = server.accept()
                        handleIncomingClient(socket)
                    } catch (_: Exception) {
                        break
                    }
                }
            }

            // Register via NSD for zero-config Wi-Fi discovery
            try {
                val info = NsdServiceInfo().apply {
                    serviceName = "MS_${roomCode}_${mode}"
                    serviceType = this@LocalLanManager.serviceType
                    setPort(port)
                }
                val regListener = object : NsdManager.RegistrationListener {
                    override fun onServiceRegistered(serviceInfo: NsdServiceInfo) {}
                    override fun onRegistrationFailed(serviceInfo: NsdServiceInfo, errorCode: Int) {}
                    override fun onServiceUnregistered(serviceInfo: NsdServiceInfo) {}
                    override fun onUnregistrationFailed(serviceInfo: NsdServiceInfo, errorCode: Int) {}
                }
                registrationListener = regListener
                nsdManager?.registerService(info, NsdManager.PROTOCOL_DNS_SD, regListener)
            } catch (_: Exception) {
            }

            JSONObject().apply {
                put("ok", true)
                put("ip", ip)
                put("port", port)
                put("roomCode", roomCode)
                put("hostName", hostName)
                put("mode", mode)
            }
        } catch (e: Exception) {
            JSONObject().apply {
                put("ok", false)
                put("error", e.message ?: "Failed to host LAN room")
            }
        }
    }

    private fun handleIncomingClient(socket: Socket) {
        executor.execute {
            var writer: PrintWriter? = null
            try {
                writer = PrintWriter(socket.getOutputStream(), true)
                hostClients.add(writer)
                val reader = BufferedReader(InputStreamReader(socket.getInputStream()))
                while (isHostRunning && !socket.isClosed) {
                    val line = reader.readLine() ?: break
                    // Broadcast to all other connected LAN clients and notify host WebView
                    for (other in hostClients) {
                        if (other !== writer) {
                            other.println(line)
                        }
                    }
                    try {
                        onLanEvent("message", JSONObject(line))
                    } catch (_: Exception) {
                    }
                }
            } catch (_: Exception) {
            } finally {
                if (writer != null) hostClients.remove(writer)
                try {
                    socket.close()
                } catch (_: Exception) {
                }
            }
        }
    }

    fun connectToHost(hostIp: String, port: Int): JSONObject {
        stopClient()
        return try {
            val socket = Socket(hostIp, port)
            clientSocket = socket
            clientWriter = PrintWriter(socket.getOutputStream(), true)
            isClientConnected = true

            executor.execute {
                try {
                    val reader = BufferedReader(InputStreamReader(socket.getInputStream()))
                    while (isClientConnected && !socket.isClosed) {
                        val line = reader.readLine() ?: break
                        try {
                            onLanEvent("message", JSONObject(line))
                        } catch (_: Exception) {
                        }
                    }
                } catch (_: Exception) {
                } finally {
                    isClientConnected = false
                    onLanEvent("disconnected", JSONObject().put("hostIp", hostIp))
                }
            }

            JSONObject().apply {
                put("ok", true)
                put("hostIp", hostIp)
                put("port", port)
            }
        } catch (e: Exception) {
            JSONObject().apply {
                put("ok", false)
                put("error", e.message ?: "Could not connect to LAN host")
            }
        }
    }

    fun sendMessage(jsonLine: String): Boolean {
        return try {
            val clean = jsonLine.replace("\n", " ").replace("\r", " ")
            if (isHostRunning) {
                executor.execute {
                    for (w in hostClients) {
                        try {
                            w.println(clean)
                        } catch (_: Exception) {
                        }
                    }
                }
                true
            } else if (isClientConnected && clientWriter != null) {
                executor.execute {
                    try {
                        clientWriter?.println(clean)
                    } catch (_: Exception) {
                    }
                }
                true
            } else {
                false
            }
        } catch (_: Exception) {
            false
        }
    }

    @Suppress("DEPRECATION")
    fun startDiscovery() {
        stopDiscovery()
        discoveredRooms.clear()
        try {
            val listener = object : NsdManager.DiscoveryListener {
                override fun onDiscoveryStarted(regType: String) {}
                override fun onServiceFound(service: NsdServiceInfo) {
                    if (service.serviceType.contains("mobeenstrike")) {
                        try {
                            nsdManager?.resolveService(service, object : NsdManager.ResolveListener {
                                override fun onResolveFailed(info: NsdServiceInfo, errorCode: Int) {}
                                override fun onServiceResolved(info: NsdServiceInfo) {
                                    val hostAddr = info.host?.hostAddress ?: return
                                    val roomObj = JSONObject().apply {
                                        put("serviceName", info.serviceName)
                                        put("ip", hostAddr)
                                        put("port", info.port)
                                    }
                                    discoveredRooms.removeAll { it.optString("serviceName") == info.serviceName }
                                    discoveredRooms.add(roomObj)
                                    onLanEvent("rooms", JSONObject().put("rooms", JSONArray(discoveredRooms)))
                                }
                            })
                        } catch (_: Exception) {
                        }
                    }
                }
                override fun onServiceLost(service: NsdServiceInfo) {
                    discoveredRooms.removeAll { it.optString("serviceName") == service.serviceName }
                    onLanEvent("rooms", JSONObject().put("rooms", JSONArray(discoveredRooms)))
                }
                override fun onDiscoveryStopped(serviceType: String) {}
                override fun onStartDiscoveryFailed(serviceType: String, errorCode: Int) {}
                override fun onStopDiscoveryFailed(serviceType: String, errorCode: Int) {}
            }
            discoveryListener = listener
            nsdManager?.discoverServices(serviceType, NsdManager.PROTOCOL_DNS_SD, listener)
        } catch (_: Exception) {
        }
    }

    fun stopDiscovery() {
        try {
            discoveryListener?.let { nsdManager?.stopServiceDiscovery(it) }
        } catch (_: Exception) {
        }
        discoveryListener = null
    }

    fun stopClient() {
        isClientConnected = false
        try {
            clientSocket?.close()
        } catch (_: Exception) {
        }
        clientSocket = null
        clientWriter = null
    }

    fun stopAll() {
        isHostRunning = false
        stopClient()
        stopDiscovery()
        try {
            registrationListener?.let { nsdManager?.unregisterService(it) }
        } catch (_: Exception) {
        }
        registrationListener = null
        try {
            serverSocket?.close()
        } catch (_: Exception) {
        }
        serverSocket = null
        hostClients.clear()
    }
}
