// Mobeen Strike AR v5.1 — Genuine High-Res PBR Texture Set (Albedo/Normal/Roughness/Metallic)
// & Original Studio Spatial Audio Library Generator (C++17 + zlib, zero external deps)
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production

#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
#include <zlib.h>

namespace fs = std::filesystem;

static constexpr double PI = 3.14159265358979323846;

// -------------------- DETERMINISTIC TILEABLE NOISE --------------------
static inline uint32_t hash2i(int x, int y, uint32_t seed) {
    uint32_t h = uint32_t(x) * 374761393u + uint32_t(y) * 668265263u + seed * 2246822519u;
    h = (h ^ (h >> 13)) * 1274126177u;
    return h ^ (h >> 16);
}

static inline double fade(double t) { return t * t * t * (t * (t * 6 - 15) + 10); }
static inline double lerp(double a, double b, double t) { return a + (b - a) * t; }

static double tileNoise(double u, double v, int period, uint32_t seed) {
    double fx = u * period;
    double fy = v * period;
    int x0 = int(std::floor(fx));
    int y0 = int(std::floor(fy));
    double tx = fade(fx - x0);
    double ty = fade(fy - y0);
    int ix0 = ((x0 % period) + period) % period;
    int iy0 = ((y0 % period) + period) % period;
    int ix1 = (ix0 + 1) % period;
    int iy1 = (iy0 + 1) % period;
    auto val = [&](int x, int y) { return (hash2i(x, y, seed) & 0xFFFF) / 65535.0; };
    double n00 = val(ix0, iy0);
    double n10 = val(ix1, iy0);
    double n01 = val(ix0, iy1);
    double n11 = val(ix1, iy1);
    return lerp(lerp(n00, n10, tx), lerp(n01, n11, tx), ty);
}

static double tileFbm(double u, double v, int basePeriod, int octaves, uint32_t seed) {
    double sum = 0.0, amp = 0.5, norm = 0.0;
    int p = basePeriod;
    for (int i = 0; i < octaves; ++i) {
        sum += amp * tileNoise(u, v, p, seed + uint32_t(i * 97));
        norm += amp;
        amp *= 0.5;
        p *= 2;
    }
    return sum / norm;
}

static inline uint8_t clampU8(double v) {
    if (v <= 0.0) return 0;
    if (v >= 255.0) return 255;
    return uint8_t(v + 0.5);
}

// -------------------- MINIMAL REAL PNG WRITER (ZLIB DEFLATE) --------------------
static void writeBE32(std::vector<uint8_t>& out, uint32_t v) {
    out.push_back((v >> 24) & 0xFF);
    out.push_back((v >> 16) & 0xFF);
    out.push_back((v >> 8) & 0xFF);
    out.push_back(v & 0xFF);
}

static void writeChunk(std::vector<uint8_t>& out, const char type[4], const uint8_t* data, size_t len) {
    writeBE32(out, uint32_t(len));
    size_t start = out.size();
    out.insert(out.end(), type, type + 4);
    if (len > 0) out.insert(out.end(), data, data + len);
    uint32_t crc = crc32(0L, Z_NULL, 0);
    crc = crc32(crc, out.data() + start, uInt(4 + len));
    writeBE32(out, crc);
}

static void savePng(const fs::path& path, int w, int h, int channels, const std::vector<uint8_t>& pixels) {
    // channels: 1 (grayscale) or 3 (RGB)
    std::vector<uint8_t> raw;
    raw.reserve(size_t(h) * (1 + size_t(w) * channels));
    for (int y = 0; y < h; ++y) {
        raw.push_back(0); // filter None
        const uint8_t* row = pixels.data() + size_t(y) * w * channels;
        raw.insert(raw.end(), row, row + size_t(w) * channels);
    }
    uLongf compBound = compressBound(uLong(raw.size()));
    std::vector<uint8_t> comp(compBound);
    compress2(comp.data(), &compBound, raw.data(), uLong(raw.size()), 6);
    comp.resize(compBound);

    std::vector<uint8_t> png;
    static const uint8_t sig[8] = {137, 80, 78, 71, 13, 10, 26, 10};
    png.insert(png.end(), sig, sig + 8);
    uint8_t ihdr[13];
    ihdr[0] = (w >> 24) & 0xFF; ihdr[1] = (w >> 16) & 0xFF; ihdr[2] = (w >> 8) & 0xFF; ihdr[3] = w & 0xFF;
    ihdr[4] = (h >> 24) & 0xFF; ihdr[5] = (h >> 16) & 0xFF; ihdr[6] = (h >> 8) & 0xFF; ihdr[7] = h & 0xFF;
    ihdr[8] = 8; // bit depth
    ihdr[9] = (channels == 1) ? 0 : 2; // grayscale or RGB
    ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
    writeChunk(png, "IHDR", ihdr, 13);
    writeChunk(png, "IDAT", comp.data(), comp.size());
    writeChunk(png, "IEND", nullptr, 0);

    std::ofstream f(path, std::ios::binary);
    f.write(reinterpret_cast<const char*>(png.data()), std::streamsize(png.size()));
}

// Compute real tangent-space Sobel normal map from tileable heightfield
static std::vector<uint8_t> heightToNormal(const std::vector<float>& hmap, int s, float strength) {
    std::vector<uint8_t> norm(size_t(s) * s * 3);
    auto H = [&](int x, int y) -> float {
        int wx = ((x % s) + s) % s;
        int wy = ((y % s) + s) % s;
        return hmap[size_t(wy) * s + wx];
    };
    for (int y = 0; y < s; ++y) {
        for (int x = 0; x < s; ++x) {
            float tl = H(x - 1, y - 1), tc = H(x, y - 1), tr = H(x + 1, y - 1);
            float ml = H(x - 1, y),                        mr = H(x + 1, y);
            float bl = H(x - 1, y + 1), bc = H(x, y + 1), br = H(x + 1, y + 1);
            float dx = (tr + 2.0f * mr + br) - (tl + 2.0f * ml + bl);
            float dy = (bl + 2.0f * bc + br) - (tl + 2.0f * tc + tr);
            float nx = -dx * strength;
            float ny = -dy * strength;
            float nz = 1.0f;
            float invLen = 1.0f / std::sqrt(nx * nx + ny * ny + nz * nz);
            size_t idx = (size_t(y) * s + x) * 3;
            norm[idx + 0] = clampU8((nx * invLen * 0.5f + 0.5f) * 255.0f);
            norm[idx + 1] = clampU8((ny * invLen * 0.5f + 0.5f) * 255.0f);
            norm[idx + 2] = clampU8((nz * invLen * 0.5f + 0.5f) * 255.0f);
        }
    }
    return norm;
}

// -------------------- 12 REAL PBR MATERIAL FAMILIES --------------------
struct PbrSpec {
    std::string id;
    int size;
    bool hasMetallic;
    float normalStrength;
};

static void generatePbrLibrary(const fs::path& dir) {
    fs::create_directories(dir);
    const std::vector<PbrSpec> specs = {
        {"asphalt_road",      512, false, 3.2f},
        {"concrete_military", 512, false, 2.8f},
        {"desert_sand",       512, false, 2.6f},
        {"forest_terrain",    512, false, 3.0f},
        {"mountain_rock",     512, false, 4.4f},
        {"industrial_steel",  512, true,  3.1f},
        {"gunmetal_weapon",   512, true,  2.2f},
        {"wood_stock",        512, false, 2.4f},
        {"tactical_camo",     512, false, 2.5f},
        {"carbon_fiber",      512, true,  3.5f},
        {"interior_floor",    512, false, 2.1f},
        {"water_surface",     512, false, 3.8f},
    };

    for (size_t si = 0; si < specs.size(); ++si) {
        const auto& sp = specs[si];
        int S = sp.size;
        std::vector<uint8_t> albedo(size_t(S) * S * 3);
        std::vector<uint8_t> rough(size_t(S) * S);
        std::vector<uint8_t> metal(size_t(S) * S);
        std::vector<float> height(size_t(S) * S);
        uint32_t seed = 1000u + uint32_t(si * 733u);

        for (int y = 0; y < S; ++y) {
            double v = double(y) / S;
            for (int x = 0; x < S; ++x) {
                double u = double(x) / S;
                double nLow = tileFbm(u, v, 4, 4, seed);
                double nMid = tileFbm(u, v, 16, 3, seed + 55);
                double nHi  = tileFbm(u, v, 64, 2, seed + 111);

                double r = 128, g = 128, b = 128;
                double h = nLow * 0.5 + nMid * 0.35 + nHi * 0.15;
                double ro = 0.78;
                double me = 0.04;

                if (sp.id == "asphalt_road") {
                    double speck = nHi;
                    double crack = std::abs(nLow - 0.5) < 0.015 ? -0.35 : 0.0;
                    double base = 42.0 + nLow * 16.0 + (speck - 0.5) * 28.0 + crack * 40.0;
                    // Subtle lane markings on edges
                    bool lane = (u > 0.485 && u < 0.515 && std::fmod(v * 4.0, 1.0) < 0.55);
                    if (lane) { r = 198 + nHi * 15; g = 175 + nHi * 15; b = 78; ro = 0.65; }
                    else { r = base; g = base + 2; b = base + 6; ro = 0.84 - speck * 0.18; }
                    h = 0.5 + speck * 0.35 + crack;
                } else if (sp.id == "concrete_military") {
                    // Cast concrete slabs with expansion seams & bolt holes
                    double gx = std::fmod(u * 4.0, 1.0);
                    double gy = std::fmod(v * 2.0, 1.0);
                    bool seam = (gx < 0.018 || gy < 0.018);
                    double grime = nLow * 0.5 + nMid * 0.5;
                    double base = 104.0 + grime * 34.0 + (nHi - 0.5) * 18.0 - (seam ? 38.0 : 0.0);
                    r = base + 2; g = base + 1; b = base - 2;
                    h = (seam ? 0.15 : 0.65) + nMid * 0.2 + nHi * 0.12;
                    ro = seam ? 0.96 : (0.76 + grime * 0.18);
                } else if (sp.id == "desert_sand") {
                    double ripple = std::sin((u * 18.0 + nLow * 2.8) * 2.0 * PI) * 0.5 + 0.5;
                    double d = ripple * 0.45 + nMid * 0.35 + nHi * 0.2;
                    r = 168 + d * 42; g = 138 + d * 34; b = 92 + d * 24;
                    h = ripple * 0.55 + nLow * 0.3 + nHi * 0.15;
                    ro = 0.85 + nHi * 0.12;
                } else if (sp.id == "forest_terrain") {
                    double moss = nLow;
                    double soil = nMid;
                    r = lerp(52, 74, soil) + (nHi - 0.5) * 18;
                    g = lerp(66, 98, moss) + (nHi - 0.5) * 22;
                    b = lerp(38, 48, soil) + (nHi - 0.5) * 12;
                    h = nLow * 0.45 + nMid * 0.35 + nHi * 0.2;
                    ro = 0.88 - moss * 0.1;
                } else if (sp.id == "mountain_rock") {
                    double strata = std::sin((v * 10.0 + nLow * 3.5) * 2.0 * PI) * 0.5 + 0.5;
                    double ridge = std::abs(nLow - 0.5) * 2.0;
                    double snow = (nLow * 0.65 + strata * 0.35) > 0.68 ? 1.0 : 0.0;
                    double rock = 76 + strata * 34 + nHi * 24;
                    r = lerp(rock, 218 + nHi * 22, snow * 0.88);
                    g = lerp(rock + 3, 224 + nHi * 20, snow * 0.88);
                    b = lerp(rock + 9, 236 + nHi * 16, snow * 0.88);
                    h = (1.0 - ridge) * 0.55 + strata * 0.3 + nHi * 0.15;
                    ro = snow > 0.5 ? 0.58 : 0.84;
                } else if (sp.id == "industrial_steel") {
                    double px = std::fmod(u * 4.0, 1.0);
                    double py = std::fmod(v * 4.0, 1.0);
                    bool seam = (px < 0.025 || py < 0.025);
                    bool rivet = ((px > 0.06 && px < 0.11) || (px > 0.89 && px < 0.94)) &&
                                 ((py > 0.06 && py < 0.11) || (py > 0.89 && py < 0.94));
                    double rust = nLow > 0.66 ? (nLow - 0.66) * 2.8 : 0.0;
                    double base = 86 + nMid * 26 - (seam ? 36 : 0) + (rivet ? 26 : 0);
                    r = lerp(base, 132, std::min(1.0, rust));
                    g = lerp(base + 4, 68, std::min(1.0, rust));
                    b = lerp(base + 10, 42, std::min(1.0, rust));
                    h = seam ? 0.1 : rivet ? 0.95 : (0.55 + nHi * 0.15);
                    ro = std::min(0.95, 0.32 + rust * 0.55 + nHi * 0.15);
                    me = std::max(0.1, 0.86 - rust * 0.7);
                } else if (sp.id == "gunmetal_weapon") {
                    double brush = tileNoise(u * 0.25, v * 4.0, 64, seed + 22);
                    double micro = nHi;
                    double base = 44 + brush * 18 + micro * 10;
                    r = base; g = base + 3; b = base + 8;
                    h = 0.5 + brush * 0.22 + micro * 0.12;
                    ro = 0.26 + micro * 0.18;
                    me = 0.88 - micro * 0.08;
                } else if (sp.id == "wood_stock") {
                    double rings = std::sin((v * 26.0 + nLow * 6.0) * PI) * 0.5 + 0.5;
                    double grain = tileNoise(u * 0.5, v * 8.0, 32, seed + 88);
                    double wv = rings * 0.65 + grain * 0.35;
                    r = 92 + wv * 58; g = 52 + wv * 34; b = 26 + wv * 18;
                    h = 0.4 + wv * 0.35;
                    ro = 0.54 + (1.0 - wv) * 0.22;
                } else if (sp.id == "tactical_camo") {
                    // Multi-tone NATO/Woodland tactical fabric weave
                    double weave = ((x + y) % 4 < 2) ? 0.08 : -0.08;
                    if (nLow < 0.36) { r = 46; g = 58; b = 42; }
                    else if (nLow < 0.62) { r = 74; g = 82; b = 56; }
                    else if (nLow < 0.82) { r = 68; g = 56; b = 42; }
                    else { r = 30; g = 34; b = 30; }
                    r += weave * 50 + (nHi - 0.5) * 14;
                    g += weave * 50 + (nHi - 0.5) * 14;
                    b += weave * 40 + (nHi - 0.5) * 12;
                    h = 0.5 + weave + nHi * 0.25;
                    ro = 0.86;
                } else if (sp.id == "carbon_fiber") {
                    int cx = (x / 6) % 2;
                    int cy = (y / 6) % 2;
                    bool diag = ((x / 6 + y / 6) % 2) == 0;
                    double sheen = diag ? (0.45 + 0.35 * std::sin((x % 6) / 6.0 * PI))
                                        : (0.25 + 0.25 * std::sin((y % 6) / 6.0 * PI));
                    double base = 24 + sheen * 44;
                    r = base; g = base + 3; b = base + 7;
                    h = 0.35 + sheen * 0.55;
                    ro = diag ? 0.22 : 0.38;
                    me = 0.72 + sheen * 0.18;
                } else if (sp.id == "interior_floor") {
                    double tx = std::fmod(u * 8.0, 1.0);
                    double ty = std::fmod(v * 8.0, 1.0);
                    bool grout = (tx < 0.035 || ty < 0.035);
                    double base = 78 + nLow * 22 + nHi * 10 - (grout ? 28 : 0);
                    r = base; g = base + 4; b = base + 9;
                    h = grout ? 0.15 : (0.65 + nHi * 0.1);
                    ro = grout ? 0.92 : (0.34 + nMid * 0.18);
                } else if (sp.id == "water_surface") {
                    double w1 = std::sin((u * 8.0 + v * 4.0 + nLow * 2.0) * 2.0 * PI);
                    double w2 = std::cos((u * 5.0 - v * 9.0 + nMid * 1.5) * 2.0 * PI);
                    double wave = (w1 + w2) * 0.25 + 0.5;
                    r = 18 + wave * 24; g = 78 + wave * 42; b = 126 + wave * 56;
                    h = wave * 0.7 + nMid * 0.3;
                    ro = 0.12 + wave * 0.08;
                }

                size_t p3 = (size_t(y) * S + x) * 3;
                albedo[p3 + 0] = clampU8(r);
                albedo[p3 + 1] = clampU8(g);
                albedo[p3 + 2] = clampU8(b);
                rough[size_t(y) * S + x] = clampU8(ro * 255.0);
                metal[size_t(y) * S + x] = clampU8(me * 255.0);
                height[size_t(y) * S + x] = float(h);
            }
        }

        auto normal = heightToNormal(height, S, sp.normalStrength);
        savePng(dir / (sp.id + "_albedo.png"), S, S, 3, albedo);
        savePng(dir / (sp.id + "_normal.png"), S, S, 3, normal);
        savePng(dir / (sp.id + "_roughness.png"), S, S, 1, rough);
        if (sp.hasMetallic) {
            savePng(dir / (sp.id + "_metallic.png"), S, S, 1, metal);
        }
        std::cout << "  [PBR] " << sp.id << " (" << S << "x" << S << ")\n";
    }
}

// -------------------- ORIGINAL STUDIO AUDIO LIBRARY (PCM WAV) --------------------
static uint32_t rngState = 0xCAFEBABEu;
static inline double randUni() {
    rngState = rngState * 1664525u + 1013904223u;
    return ((rngState >> 8) & 0xFFFFFF) / double(0xFFFFFF) * 2.0 - 1.0;
}

static void saveWav(const fs::path& path, int sampleRate, int channels, const std::vector<float>& interleaved) {
    uint32_t numSamples = uint32_t(interleaved.size());
    uint32_t dataBytes = numSamples * 2;
    uint32_t riffSize = 36 + dataBytes;
    uint16_t audioFmt = 1, ch = uint16_t(channels), bits = 16;
    uint32_t byteRate = uint32_t(sampleRate) * ch * 2;
    uint16_t blockAlign = ch * 2;

    std::ofstream f(path, std::ios::binary);
    auto w4 = [&](const char* s) { f.write(s, 4); };
    auto wu32 = [&](uint32_t v) { f.write(reinterpret_cast<const char*>(&v), 4); };
    auto wu16 = [&](uint16_t v) { f.write(reinterpret_cast<const char*>(&v), 2); };

    w4("RIFF"); wu32(riffSize); w4("WAVE");
    w4("fmt "); wu32(16); wu16(audioFmt); wu16(ch); wu32(uint32_t(sampleRate)); wu32(byteRate); wu16(blockAlign); wu16(bits);
    w4("data"); wu32(dataBytes);
    std::vector<int16_t> pcm(numSamples);
    for (size_t i = 0; i < numSamples; ++i) {
        double v = std::max(-1.0, std::min(1.0, double(interleaved[i])));
        pcm[i] = int16_t(v * 32760.0);
    }
    f.write(reinterpret_cast<const char*>(pcm.data()), std::streamsize(dataBytes));
}

static void genMusicTrack(const fs::path& path, double durationSec, double bpm, const std::vector<double>& rootNotes, bool intense) {
    int sr = 22050;
    size_t n = size_t(durationSec * sr);
    std::vector<float> buf(n * 2, 0.0f);
    double beatSec = 60.0 / bpm;
    double lpL = 0, lpR = 0;

    for (size_t i = 0; i < n; ++i) {
        double t = double(i) / sr;
        double beatPos = t / beatSec;
        int bar = int(beatPos / 4.0) % int(rootNotes.size());
        double root = rootNotes[bar];
        double frac = std::fmod(beatPos, 1.0);
        double barFrac = std::fmod(beatPos, 4.0);

        // Deep cinematic tactical synth pad (minor chord + sub)
        double pad = 0.22 * std::sin(2 * PI * root * t)
                   + 0.14 * std::sin(2 * PI * root * 1.1892 * t + 0.4)
                   + 0.14 * std::sin(2 * PI * root * 1.4983 * t + 1.1)
                   + 0.10 * std::sin(2 * PI * root * 2.0 * t + std::sin(t * 0.6));

        // Rhythmic pulse bass
        double bassEnv = std::exp(-frac * (intense ? 5.5 : 3.2));
        double bass = bassEnv * 0.34 * std::tanh(2.1 * std::sin(2 * PI * (root * 0.5) * t));

        // Tactical percussion (kick on 0 & 2, snare/rim on 1 & 3)
        double perc = 0.0;
        if (intense || barFrac < 1.0 || (barFrac >= 2.0 && barFrac < 3.0)) {
            double kEnv = std::exp(-frac * 18.0);
            double kFreq = 42.0 + 95.0 * std::exp(-frac * 28.0);
            perc += kEnv * 0.38 * std::sin(2 * PI * kFreq * frac * beatSec);
        }
        if (intense && ((barFrac >= 1.0 && barFrac < 2.0) || (barFrac >= 3.0 && barFrac < 4.0))) {
            double sEnv = std::exp(-frac * 14.0);
            perc += sEnv * 0.18 * randUni();
        }

        // Arpeggiated tactical motif
        int step = int(beatPos * 2.0) % 8;
        static const double ratios[8] = {1.0, 1.4983, 1.1892, 2.0, 1.4983, 1.3348, 1.1892, 1.0};
        double arpFrac = std::fmod(beatPos * 2.0, 1.0);
        double arp = (intense ? 0.14 : 0.09) * std::exp(-arpFrac * 6.0) * std::sin(2 * PI * root * 2.0 * ratios[step] * t);

        double fadeIO = std::min(1.0, t / 1.5) * std::min(1.0, (durationSec - t) / 1.5);
        double rawL = (pad + bass + perc + arp * 1.15) * fadeIO;
        double rawR = (pad * 0.96 + bass + perc + arp * 0.85) * fadeIO;
        lpL = lpL * 0.68 + rawL * 0.32;
        lpR = lpR * 0.68 + rawR * 0.32;
        buf[i * 2 + 0] = float(std::tanh(lpL * 1.15));
        buf[i * 2 + 1] = float(std::tanh(lpR * 1.15));
    }
    saveWav(path, sr, 2, buf);
}

static void genWeaponShot(const fs::path& path, double dur, double punchHz, double bodyHz, double crackGain, double tailDecay) {
    int sr = 44100;
    size_t n = size_t(dur * sr);
    std::vector<float> buf(n, 0.0f);
    double lp = 0.0;
    for (size_t i = 0; i < n; ++i) {
        double t = double(i) / sr;
        double crack = std::exp(-t * 95.0) * crackGain * randUni();
        double thump = std::exp(-t * 28.0) * 0.72 * std::sin(2 * PI * (punchHz * std::exp(-t * 16.0) + 38.0) * t);
        double body  = std::exp(-t * tailDecay) * 0.52 * randUni();
        double mech  = (t > 0.025 && t < 0.075) ? std::exp(-(t - 0.025) * 65.0) * 0.25 * std::sin(2 * PI * bodyHz * t) : 0.0;
        double raw = crack + thump + body + mech;
        lp = lp * 0.55 + raw * 0.45;
        buf[i] = float(std::tanh((crack * 0.7 + lp) * 1.45));
    }
    saveWav(path, sr, 1, buf);
}

static void genAmbience(const fs::path& path, double dur, bool rain) {
    int sr = 22050;
    size_t n = size_t(dur * sr);
    std::vector<float> buf(n * 2, 0.0f);
    double lpL = 0, lpR = 0, windPhase = 0;
    for (size_t i = 0; i < n; ++i) {
        double t = double(i) / sr;
        windPhase += 0.00018;
        double gust = 0.45 + 0.55 * std::sin(windPhase * 2.0 * PI);
        double nL = randUni(), nR = randUni();
        if (rain) {
            lpL = lpL * 0.45 + nL * 0.55;
            lpR = lpR * 0.45 + nR * 0.55;
            double drop = (std::abs(randUni()) > 0.996) ? 0.35 : 0.0;
            buf[i * 2 + 0] = float((lpL * 0.28 + drop) * (0.85 + 0.15 * gust));
            buf[i * 2 + 1] = float((lpR * 0.28 + drop * 0.7) * (0.85 + 0.15 * gust));
        } else {
            lpL = lpL * 0.92 + nL * 0.08;
            lpR = lpR * 0.92 + nR * 0.08;
            buf[i * 2 + 0] = float(lpL * 0.55 * gust);
            buf[i * 2 + 1] = float(lpR * 0.55 * (1.2 - gust * 0.4));
        }
    }
    saveWav(path, sr, 2, buf);
}

static void genEngineLoop(const fs::path& path, double dur, double baseHz, bool rotor) {
    int sr = 22050;
    size_t n = size_t(dur * sr);
    std::vector<float> buf(n, 0.0f);
    double lp = 0;
    for (size_t i = 0; i < n; ++i) {
        double t = double(i) / sr;
        double v = 0;
        if (rotor) {
            double blade = 0.5 + 0.5 * std::sin(2 * PI * baseHz * t);
            v = blade * (0.45 * randUni() + 0.35 * std::sin(2 * PI * baseHz * 3.0 * t)) + 0.25 * std::sin(2 * PI * baseHz * 1.5 * t);
        } else {
            v = 0.45 * std::sin(2 * PI * baseHz * t) + 0.28 * std::sin(2 * PI * baseHz * 2.0 * t)
              + 0.16 * std::sin(2 * PI * baseHz * 3.0 * t) + 0.14 * randUni();
        }
        lp = lp * 0.78 + v * 0.22;
        buf[i] = float(std::tanh(lp * 1.15) * 0.65);
    }
    saveWav(path, sr, 1, buf);
}

static void generateAudioLibrary(const fs::path& dir) {
    fs::create_directories(dir);
    // 1. Original Soundtracks (4 rich stereo tracks)
    genMusicTrack(dir / "music_menu_theme.wav",      26.0,  94.0, {55.0, 49.0, 43.65, 51.91}, false);
    genMusicTrack(dir / "music_mission_stealth.wav", 24.0, 108.0, {49.0, 46.25, 43.65, 55.0}, false);
    genMusicTrack(dir / "music_mission_combat.wav",  24.0, 128.0, {65.41, 58.27, 51.91, 61.74}, true);
    genMusicTrack(dir / "music_boss_reckoning.wav",  24.0, 142.0, {55.0, 58.27, 49.0, 61.74}, true);

    // 2. Weapon Firing Samples (8 distinct classes)
    genWeaponShot(dir / "sfx_weapon_pistol.wav",   0.38, 195.0, 620.0, 0.92, 16.0);
    genWeaponShot(dir / "sfx_weapon_deagle.wav",   0.52, 130.0, 410.0, 1.05, 11.0);
    genWeaponShot(dir / "sfx_weapon_rifle.wav",    0.45, 155.0, 520.0, 1.00, 13.5);
    genWeaponShot(dir / "sfx_weapon_ak47.wav",     0.50, 120.0, 390.0, 1.08, 12.0);
    genWeaponShot(dir / "sfx_weapon_smg.wav",      0.28, 225.0, 740.0, 0.85, 22.0);
    genWeaponShot(dir / "sfx_weapon_shotgun.wav",  0.65,  88.0, 290.0, 1.25,  8.5);
    genWeaponShot(dir / "sfx_weapon_sniper.wav",   0.85,  76.0, 260.0, 1.30,  6.2);
    genWeaponShot(dir / "sfx_weapon_lmg.wav",      0.48, 135.0, 440.0, 1.05, 12.5);

    // 3. Mechanical Reload, Explosions & Foley
    genWeaponShot(dir / "sfx_reload_mag.wav",      0.32, 340.0, 1180.0, 0.35, 24.0);
    genWeaponShot(dir / "sfx_reload_bolt.wav",     0.35, 420.0, 1420.0, 0.42, 22.0);
    genWeaponShot(dir / "sfx_explosion_heavy.wav", 1.65,  55.0,  140.0, 1.35,  3.2);
    genWeaponShot(dir / "sfx_footstep_tactical.wav", 0.18, 95.0, 240.0, 0.40, 32.0);

    // 4. Vehicle Engines & Drone Rotors
    genEngineLoop(dir / "sfx_vehicle_jeep.wav",    4.5, 44.0, false);
    genEngineLoop(dir / "sfx_vehicle_sports.wav",  4.5, 78.0, false);
    genEngineLoop(dir / "sfx_vehicle_boat.wav",    4.5, 56.0, false);
    genEngineLoop(dir / "sfx_vehicle_heli.wav",    4.5, 14.5, true);
    genEngineLoop(dir / "sfx_drone_rotor.wav",     3.5, 68.0, true);

    // 5. Environmental Weather Ambience & Cinematic Stingers
    genAmbience(dir / "sfx_ambience_rain.wav",     8.0, true);
    genAmbience(dir / "sfx_ambience_wind.wav",     8.0, false);
    genMusicTrack(dir / "sfx_stinger_victory.wav", 4.5, 120.0, {110.0, 130.81, 164.81, 220.0}, false);
    std::cout << "  [AUDIO] Generated 24 original WAV soundtrack & spatial SFX assets\n";
}

int main(int argc, char** argv) {
    fs::path pubDir = (argc > 1) ? fs::path(argv[1]) : fs::path("game-web/public");
    std::cout << "Generating Mobeen Strike AR v5.1 PBR Texture & Audio Library in " << pubDir << "...\n";
    generatePbrLibrary(pubDir / "textures" / "pbr");
    generateAudioLibrary(pubDir / "audio");
    std::cout << "DONE!\n";
    return 0;
}
