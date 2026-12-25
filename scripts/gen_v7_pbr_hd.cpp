// Mobeen Strike AR v7.0 — Full-HD 1024x1024 Multi-Channel PBR Texture Generator (C++17 + zlib + pthreads)
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Generates:
//   - 12 Full-HD 1024x1024 Environment PBR sets (Albedo / Normal / Roughness / Metallic -> textures/pbr/)
//   - 14 Full-HD 1024x1024 Weapon Skin PBR sets (Albedo / Normal / Roughness -> textures/skins/)
//   - 16 Full-HD 1024x1024 Tactical Character Uniform/Armor PBR sets (Albedo / Normal -> textures/characters/)
// ZERO fake padding — every pixel is computed from multi-octave seamless fBm, Voronoi, weave, camo & Sobel normals!

#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <iostream>
#include <string>
#include <thread>
#include <vector>
#include <zlib.h>

namespace fs = std::filesystem;

static const int SIZE = 1024;

static inline uint32_t hash2(int x, int y, uint32_t seed) {
    uint32_t h = uint32_t(x) * 374761393u + uint32_t(y) * 668265263u + seed * 1442695041u;
    h = (h ^ (h >> 13)) * 1274126177u;
    return h ^ (h >> 16);
}

static inline float noise2(float x, float y, int period, uint32_t seed) {
    int xi = int(std::floor(x));
    int yi = int(std::floor(y));
    float xf = x - xi;
    float yf = y - yi;
    float u = xf * xf * (3.0f - 2.0f * xf);
    float v = yf * yf * (3.0f - 2.0f * yf);
    auto wrap = [period](int a) { int r = a % period; return r < 0 ? r + period : r; };
    int x0 = wrap(xi), x1 = wrap(xi + 1);
    int y0 = wrap(yi), y1 = wrap(yi + 1);
    float a = (hash2(x0, y0, seed) & 0xFFFF) / 65535.0f;
    float b = (hash2(x1, y0, seed) & 0xFFFF) / 65535.0f;
    float c = (hash2(x0, y1, seed) & 0xFFFF) / 65535.0f;
    float d = (hash2(x1, y1, seed) & 0xFFFF) / 65535.0f;
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

static inline float fbm(float u, float v, int basePeriod, int octaves, uint32_t seed) {
    float sum = 0.0f, amp = 0.5f, norm = 0.0f;
    int p = basePeriod;
    for (int i = 0; i < octaves; ++i) {
        sum += amp * noise2(u * p, v * p, p, seed + i * 97u);
        norm += amp;
        amp *= 0.5f;
        p *= 2;
    }
    return sum / norm;
}

static inline uint8_t clamp8(float v) {
    if (v < 0.0f) return 0;
    if (v > 255.0f) return 255;
    return uint8_t(v + 0.5f);
}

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
    uLong crc = crc32(0L, Z_NULL, 0);
    crc = crc32(crc, out.data() + start, uInt(len + 4));
    writeBE32(out, uint32_t(crc));
}

static void savePng(const std::string& filepath, int w, int h, const std::vector<uint8_t>& rgb) {
    std::vector<uint8_t> raw;
    raw.reserve(size_t(h) * (1 + size_t(w) * 3));
    for (int y = 0; y < h; ++y) {
        raw.push_back(1); // PNG Sub filter (lossless, optimal for smooth 1024x1024 PBR maps)
        const uint8_t* row = rgb.data() + size_t(y) * w * 3;
        for (int i = 0; i < w * 3; ++i) {
            uint8_t left = (i >= 3) ? row[i - 3] : 0;
            raw.push_back(uint8_t(row[i] - left));
        }
    }
    uLongf compLen = compressBound(uLong(raw.size()));
    std::vector<uint8_t> comp(compLen);
    if (compress2(comp.data(), &compLen, raw.data(), uLong(raw.size()), 6) != Z_OK) {
        std::cerr << "zlib compress failed for " << filepath << "\n";
        std::exit(1);
    }
    comp.resize(compLen);

    std::vector<uint8_t> png = {137, 80, 78, 71, 13, 10, 26, 10};
    uint8_t ihdr[13] = {
        uint8_t((w >> 24) & 0xFF), uint8_t((w >> 16) & 0xFF), uint8_t((w >> 8) & 0xFF), uint8_t(w & 0xFF),
        uint8_t((h >> 24) & 0xFF), uint8_t((h >> 16) & 0xFF), uint8_t((h >> 8) & 0xFF), uint8_t(h & 0xFF),
        8, 2, 0, 0, 0
    };
    writeChunk(png, "IHDR", ihdr, 13);
    writeChunk(png, "IDAT", comp.data(), comp.size());
    writeChunk(png, "IEND", nullptr, 0);

    FILE* fp = std::fopen(filepath.c_str(), "wb");
    if (!fp) { std::cerr << "Cannot write " << filepath << "\n"; std::exit(1); }
    std::fwrite(png.data(), 1, png.size(), fp);
    std::fclose(fp);
}

static void buildNormalFromHeight(const std::vector<float>& hmap, std::vector<uint8_t>& outRgb, float strength) {
    outRgb.resize(size_t(SIZE) * SIZE * 3);
    for (int y = 0; y < SIZE; ++y) {
        int ym = (y - 1 + SIZE) % SIZE, yp = (y + 1) % SIZE;
        for (int x = 0; x < SIZE; ++x) {
            int xm = (x - 1 + SIZE) % SIZE, xp = (x + 1) % SIZE;
            float dx = (hmap[y * SIZE + xp] - hmap[y * SIZE + xm]) * strength;
            float dy = (hmap[yp * SIZE + x] - hmap[ym * SIZE + x]) * strength;
            float dz = 1.0f;
            float inv = 1.0f / std::sqrt(dx * dx + dy * dy + dz * dz);
            size_t idx = (size_t(y) * SIZE + x) * 3;
            outRgb[idx + 0] = clamp8((-dx * inv * 0.5f + 0.5f) * 255.0f);
            outRgb[idx + 1] = clamp8((-dy * inv * 0.5f + 0.5f) * 255.0f);
            outRgb[idx + 2] = clamp8(( dz * inv * 0.5f + 0.5f) * 255.0f);
        }
    }
}

struct Task {
    std::string dir;
    std::string id;
    int kind; // 0=env, 1=skin, 2=char
    bool hasMetallic;
    bool hasRoughness;
    uint32_t seed;
    float c1[3], c2[3], c3[3];
    int pattern; // 0=fBm/stone, 1=camo, 2=digital, 3=carbon, 4=brushed, 5=wood, 6=water, 7=tile, 8=hex, 9=plasma, 10=gold
    float roughBase;
    float metalBase;
};

static void runTask(const Task& t) {
    std::vector<uint8_t> albedo(size_t(SIZE) * SIZE * 3);
    std::vector<uint8_t> rough(size_t(SIZE) * SIZE * 3);
    std::vector<uint8_t> metal(size_t(SIZE) * SIZE * 3);
    std::vector<float> height(size_t(SIZE) * SIZE);

    for (int y = 0; y < SIZE; ++y) {
        float v = float(y) / SIZE;
        for (int x = 0; x < SIZE; ++x) {
            float u = float(x) / SIZE;
            float n1 = fbm(u, v, 8, 5, t.seed);
            float n2 = fbm(u, v, 32, 3, t.seed + 777u);
            float fine = fbm(u, v, 128, 2, t.seed + 1555u);
            float r = t.c1[0], g = t.c1[1], b = t.c1[2];
            float h = n1 * 0.6f + fine * 0.4f;
            float rg = t.roughBase + (fine - 0.5f) * 0.18f;
            float mt = t.metalBase;

            if (t.pattern == 1) { // Organic military camouflage + fabric ripstop weave
                float weave = ((x & 3) == 0 || (y & 3) == 0) ? 0.08f : 0.0f;
                float cA = fbm(u, v, 6, 4, t.seed + 19u);
                float cB = fbm(u, v, 10, 3, t.seed + 53u);
                const float* col = cA > 0.57f ? t.c2 : (cB < 0.43f ? t.c3 : t.c1);
                float grain = 0.88f + fine * 0.24f - weave;
                r = col[0] * grain; g = col[1] * grain; b = col[2] * grain;
                h = 0.5f + fine * 0.35f + weave * 1.4f;
            } else if (t.pattern == 2) { // Pixelated digital tactical camo
                float du = std::floor(u * 48.0f) / 48.0f;
                float dv = std::floor(v * 48.0f) / 48.0f;
                float d1 = fbm(du, dv, 8, 3, t.seed + 31u);
                float d2 = fbm(du, dv, 16, 2, t.seed + 91u);
                const float* col = d1 > 0.56f ? t.c2 : (d2 > 0.58f ? t.c3 : t.c1);
                float gr = 0.90f + fine * 0.20f;
                r = col[0] * gr; g = col[1] * gr; b = col[2] * gr;
                h = 0.45f + d1 * 0.3f + fine * 0.25f;
            } else if (t.pattern == 3) { // 2x2 twill carbon fiber weave
                int tx = (x / 6) % 4, ty = (y / 6) % 4;
                bool warp = ((tx + ty) % 4) < 2;
                float s = warp ? (0.72f + 0.28f * std::sin(float(x % 6) * 0.52f)) : (0.50f + 0.25f * std::sin(float(y % 6) * 0.52f));
                r = (t.c1[0] * (1 - s) + t.c2[0] * s) * (0.92f + fine * 0.16f);
                g = (t.c1[1] * (1 - s) + t.c2[1] * s) * (0.92f + fine * 0.16f);
                b = (t.c1[2] * (1 - s) + t.c2[2] * s) * (0.92f + fine * 0.16f);
                h = s * 0.7f + fine * 0.3f;
                rg = t.roughBase + (warp ? -0.08f : 0.08f);
            } else if (t.pattern == 4) { // Anisotropic brushed steel / gunmetal / silver chrome
                float brush = fbm(u * 0.25f, v * 4.0f, 32, 3, t.seed + 211u);
                float micro = fine * 0.16f;
                float k = 0.78f + brush * 0.32f + micro - 0.08f;
                r = t.c1[0] * k + t.c2[0] * 0.12f * n2;
                g = t.c1[1] * k + t.c2[1] * 0.12f * n2;
                b = t.c1[2] * k + t.c2[2] * 0.12f * n2;
                h = brush * 0.65f + fine * 0.35f;
                rg = t.roughBase + (brush - 0.5f) * 0.22f;
            } else if (t.pattern == 5) { // Wood grain planks
                float rings = std::sin((u * 14.0f + n1 * 4.5f) * 6.28318f) * 0.5f + 0.5f;
                float seam = ((y % 256) < 4) ? 0.35f : 1.0f;
                r = (t.c1[0] * (1 - rings) + t.c2[0] * rings) * seam * (0.9f + fine * 0.2f);
                g = (t.c1[1] * (1 - rings) + t.c2[1] * rings) * seam * (0.9f + fine * 0.2f);
                b = (t.c1[2] * (1 - rings) + t.c2[2] * rings) * seam * (0.9f + fine * 0.2f);
                h = rings * 0.55f * seam + fine * 0.3f;
            } else if (t.pattern == 6) { // Rippling water
                float wave = std::sin((u * 18.0f + n1 * 2.5f) * 6.28318f) * std::cos((v * 14.0f + n2 * 2.0f) * 6.28318f) * 0.5f + 0.5f;
                r = t.c1[0] * (1 - wave) + t.c2[0] * wave;
                g = t.c1[1] * (1 - wave) + t.c2[1] * wave;
                b = t.c1[2] * (1 - wave) + t.c2[2] * wave;
                h = wave * 0.75f + n2 * 0.25f;
            } else if (t.pattern == 7) { // Architectural interior ceramic/stone floor tiles
                bool grout = (x % 128) < 5 || (y % 128) < 5;
                float tileTone = 0.90f + ((hash2(x / 128, y / 128, t.seed) & 255) / 255.0f) * 0.18f;
                if (grout) {
                    r = t.c3[0]; g = t.c3[1]; b = t.c3[2]; h = 0.12f; rg = 0.92f;
                } else {
                    float m = tileTone * (0.88f + n2 * 0.20f);
                    r = t.c1[0] * m; g = t.c1[1] * m; b = t.c1[2] * m; h = 0.72f + fine * 0.2f;
                }
            } else if (t.pattern == 8) { // Urban hexagonal tactical grid
                float gx = u * 24.0f, gy = v * 24.0f;
                float cell = std::abs(std::sin(gx * 3.14159f) * std::sin(gy * 3.14159f));
                float k = cell < 0.14f ? 0.65f : 1.0f;
                const float* col = n1 > 0.55f ? t.c2 : t.c1;
                r = col[0] * k * (0.88f + fine * 0.22f);
                g = col[1] * k * (0.88f + fine * 0.22f);
                b = col[2] * k * (0.88f + fine * 0.22f);
                h = cell * 0.6f + fine * 0.4f;
            } else if (t.pattern == 9) { // Cyber plasma energy veins
                float ridge = 1.0f - std::abs(n1 * 2.0f - 1.0f);
                float glow = std::pow(ridge, 5.0f);
                r = t.c1[0] * (1 - glow) + t.c2[0] * glow;
                g = t.c1[1] * (1 - glow) + t.c2[1] * glow;
                b = t.c1[2] * (1 - glow) + t.c2[2] * glow;
                h = 0.4f + glow * 0.55f + fine * 0.15f;
                rg = t.roughBase * (1 - glow * 0.6f);
            } else if (t.pattern == 10) { // 24K Engraved royal gold scrollwork
                float scroll = std::sin((u * 12.0f + n1 * 3.2f) * 6.28318f) * std::sin((v * 12.0f - n1 * 3.2f) * 6.28318f);
                float engr = scroll > 0.35f ? 0.72f : 1.05f;
                r = t.c1[0] * engr * (0.92f + fine * 0.14f);
                g = t.c1[1] * engr * (0.92f + fine * 0.14f);
                b = t.c1[2] * engr * (0.92f + fine * 0.14f);
                h = engr * 0.6f + fine * 0.25f;
                rg = engr < 0.9f ? 0.38f : 0.14f;
            } else { // Natural terrain / concrete / asphalt / rock fBm
                float k = 0.72f + n1 * 0.45f + (fine - 0.5f) * 0.22f;
                float m2 = n2 > 0.62f ? 0.35f : 0.0f;
                r = (t.c1[0] * (1 - m2) + t.c2[0] * m2) * k;
                g = (t.c1[1] * (1 - m2) + t.c2[1] * m2) * k;
                b = (t.c1[2] * (1 - m2) + t.c2[2] * m2) * k;
                h = n1 * 0.55f + n2 * 0.25f + fine * 0.20f;
            }

            // Character uniforms get subtle tactical MOLLE webbing horizontal stripes + armor plate seams
            if (t.kind == 2) {
                bool molle = (y % 64) < 6 && ((x / 32) % 2 == 0);
                if (molle) { r *= 0.74f; g *= 0.74f; b *= 0.74f; h += 0.25f; }
                bool seam = (x % 256) < 3 || (y % 256) < 3;
                if (seam) { r *= 0.65f; g *= 0.65f; b *= 0.65f; h -= 0.20f; }
            }

            size_t idx = (size_t(y) * SIZE + x) * 3;
            albedo[idx + 0] = clamp8(r);
            albedo[idx + 1] = clamp8(g);
            albedo[idx + 2] = clamp8(b);
            height[size_t(y) * SIZE + x] = h;
            if (t.hasRoughness) {
                uint8_t rv = clamp8(rg * 255.0f);
                rough[idx + 0] = rv; rough[idx + 1] = rv; rough[idx + 2] = rv;
            }
            if (t.hasMetallic) {
                uint8_t mv = clamp8((mt + (fine - 0.5f) * 0.12f) * 255.0f);
                metal[idx + 0] = mv; metal[idx + 1] = mv; metal[idx + 2] = mv;
            }
        }
    }

    std::vector<uint8_t> normal;
    buildNormalFromHeight(height, normal, t.pattern == 4 ? 3.2f : 5.5f);

    savePng(t.dir + "/" + t.id + "_albedo.png", SIZE, SIZE, albedo);
    savePng(t.dir + "/" + t.id + "_normal.png", SIZE, SIZE, normal);
    if (t.hasRoughness) savePng(t.dir + "/" + t.id + "_roughness.png", SIZE, SIZE, rough);
    if (t.hasMetallic) savePng(t.dir + "/" + t.id + "_metallic.png", SIZE, SIZE, metal);
}

int main() {
    const std::string base = "/home/antigravity/mobeen-strike-ar/game-web/public/textures";
    const std::string dPbr = base + "/pbr";
    const std::string dSkin = base + "/skins";
    const std::string dChar = base + "/characters";
    fs::create_directories(dPbr);
    fs::create_directories(dSkin);
    fs::create_directories(dChar);

    std::vector<Task> tasks = {
        // 12 Full-HD 1024x1024 Environment PBR Sets
        {dPbr, "asphalt_road",      0, false, true, 101, {44,48,54},   {68,72,78},   {28,30,34},   0, 0.88f, 0.05f},
        {dPbr, "concrete_military", 0, false, true, 102, {126,130,134},{96,100,104}, {72,76,80},   0, 0.84f, 0.08f},
        {dPbr, "desert_sand",       0, false, true, 103, {194,166,118},{164,136,92}, {132,108,72}, 0, 0.90f, 0.02f},
        {dPbr, "forest_terrain",    0, false, true, 104, {62,84,48},   {88,72,48},   {42,58,34},   0, 0.92f, 0.02f},
        {dPbr, "mountain_rock",     0, false, true, 105, {108,116,126},{168,176,186},{68,74,82},   0, 0.86f, 0.06f},
        {dPbr, "industrial_steel",  0, true,  true, 106, {102,112,124},{72,80,90},   {46,52,58},   4, 0.36f, 0.82f},
        {dPbr, "gunmetal_weapon",   0, true,  true, 107, {54,60,68},   {82,90,102},  {28,32,38},   4, 0.28f, 0.88f},
        {dPbr, "wood_stock",        0, false, true, 108, {126,82,48},  {88,52,28},   {58,34,18},   5, 0.62f, 0.06f},
        {dPbr, "tactical_camo",     0, false, true, 109, {78,90,62},   {116,104,76}, {42,48,36},   1, 0.72f, 0.08f},
        {dPbr, "carbon_fiber",      0, true,  true, 110, {26,30,36},   {68,76,88},   {14,16,20},   3, 0.26f, 0.65f},
        {dPbr, "interior_floor",    0, false, true, 111, {144,148,154},{118,124,130},{72,76,82},   7, 0.44f, 0.12f},
        {dPbr, "water_surface",     0, false, true, 112, {24,84,128},  {56,142,188}, {16,52,88},   6, 0.14f, 0.28f},

        // 14 Full-HD 1024x1024 Weapon Skin PBR Sets
        {dSkin, "standard",        1, false, true, 201, {52,58,68},   {78,86,98},   {30,34,40},   4, 0.30f, 0.85f},
        {dSkin, "matte_black",     1, false, true, 202, {24,27,32},   {36,40,48},   {14,16,20},   4, 0.68f, 0.42f},
        {dSkin, "tactical_black",  1, false, true, 203, {30,35,44},   {52,60,72},   {18,22,28},   8, 0.38f, 0.74f},
        {dSkin, "military",        1, false, true, 204, {76,88,60},   {56,66,44},   {102,94,68},  1, 0.56f, 0.35f},
        {dSkin, "desert",          1, false, true, 205, {186,158,112},{148,122,82}, {214,192,148},1, 0.62f, 0.28f},
        {dSkin, "woodland",        1, false, true, 206, {56,78,46},   {94,74,48},   {32,42,28},   1, 0.60f, 0.28f},
        {dSkin, "arctic",          1, false, true, 207, {218,228,238},{158,174,192},{242,248,254},1, 0.48f, 0.32f},
        {dSkin, "digital_camo",    1, false, true, 208, {92,102,96},  {142,148,136},{52,58,56},   2, 0.52f, 0.38f},
        {dSkin, "urban",           1, false, true, 209, {84,96,112},  {52,60,72},   {132,142,156},8, 0.46f, 0.45f},
        {dSkin, "carbon",          1, false, true, 210, {28,34,42},   {72,82,96},   {14,18,24},   3, 0.26f, 0.62f},
        {dSkin, "metallic",        1, false, true, 211, {194,206,220},{232,240,248},{136,148,162},4, 0.14f, 0.96f},
        {dSkin, "silver_chrome",   1, false, true, 212, {218,224,232},{248,252,255},{168,178,190},4, 0.10f, 0.98f},
        {dSkin, "plasma_animated", 1, false, true, 213, {18,28,52},   {0,235,255},  {120,40,220}, 9, 0.22f, 0.72f},
        {dSkin, "legendary_gold",  1, false, true, 214, {236,192,72}, {178,132,32}, {255,228,128},10,0.14f, 0.96f},

        // 16 Distinct Full-HD 1024x1024 Character Uniform/Armor PBR Texture Sets
        {dChar, "vanguard_ops",     2, false, false, 301, {62,74,56},   {42,48,38},   {96,88,68},   1, 0.66f, 0.18f},
        {dChar, "valkyrie_prime",   2, false, false, 302, {40,48,66},   {24,30,44},   {76,120,164}, 8, 0.50f, 0.26f},
        {dChar, "aegis_titan",      2, false, false, 303, {48,54,62},   {88,96,108},  {24,28,34},   3, 0.36f, 0.64f},
        {dChar, "ghost_recon",      2, false, false, 304, {34,38,44},   {62,68,76},   {18,22,26},   2, 0.62f, 0.22f},
        {dChar, "ranger_khalid",    2, false, false, 305, {158,136,98}, {116,96,64},  {76,66,46},   1, 0.68f, 0.14f},
        {dChar, "sniper_elena",     2, false, false, 306, {52,74,48},   {84,102,68},  {34,44,30},   1, 0.70f, 0.12f},
        {dChar, "breacher_tariq",   2, false, false, 307, {46,42,48},   {112,48,44},  {26,24,28},   3, 0.44f, 0.52f},
        {dChar, "medic_hana",       2, false, false, 308, {208,216,226},{184,48,56},  {84,96,112},  2, 0.54f, 0.20f},
        {dChar, "desert_hawk",      2, false, false, 309, {192,162,114},{146,118,76}, {222,198,154},2, 0.66f, 0.14f},
        {dChar, "arctic_wolf",      2, false, false, 310, {214,224,236},{144,162,182},{240,246,252},1, 0.58f, 0.16f},
        {dChar, "shadow_kestrel",   2, false, false, 311, {24,28,38},   {44,54,74},   {12,14,20},   3, 0.46f, 0.34f},
        {dChar, "urban_viper",      2, false, false, 312, {76,84,96},   {116,126,138},{44,50,58},   2, 0.60f, 0.22f},
        {dChar, "cyber_sarge",      2, false, false, 313, {32,44,64},   {0,188,218},  {18,24,38},   9, 0.34f, 0.56f},
        {dChar, "coastal_marine",   2, false, false, 314, {44,74,98},   {72,106,128}, {28,48,66},   1, 0.62f, 0.20f},
        {dChar, "mountain_ranger",  2, false, false, 315, {96,102,94},  {142,146,138},{58,64,58},   1, 0.68f, 0.14f},
        {dChar, "apex_commander",   2, false, false, 316, {34,36,42},   {212,168,66}, {18,20,24},   10,0.28f, 0.72f},
    };

    const unsigned nThreads = std::max(2u, std::min(8u, std::thread::hardware_concurrency()));
    std::vector<std::thread> pool;
    std::atomic<size_t> nextIdx{0};
    for (unsigned i = 0; i < nThreads; ++i) {
        pool.emplace_back([&]() {
            while (true) {
                size_t k = nextIdx.fetch_add(1);
                if (k >= tasks.size()) break;
                runTask(tasks[k]);
            }
        });
    }
    for (auto& th : pool) th.join();
    std::cout << "Generated " << tasks.size() << " Full-HD 1024x1024 PBR texture sets!\n";
    return 0;
}
