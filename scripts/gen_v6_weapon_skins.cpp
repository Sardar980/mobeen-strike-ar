// Mobeen Strike AR v6.0 — 10 Genuine 512x512 Multi-Channel PBR Weapon Skin Texture Sets (30 PNG Maps)
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Generates Albedo + Sobel Normal + Roughness PBR maps for:
// standard, military, desert, woodland, urban, arctic, carbon, metallic, plasma_animated, legendary_gold

#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <string>
#include <vector>
#include <zlib.h>

static uint32_t crc32_table[256];
static void init_crc() {
  for (uint32_t i = 0; i < 256; i++) {
    uint32_t c = i;
    for (int k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320u ^ (c >> 1)) : (c >> 1);
    crc32_table[i] = c;
  }
}
static uint32_t calc_crc(const uint8_t* data, size_t len) {
  uint32_t c = 0xFFFFFFFFu;
  for (size_t i = 0; i < len; i++) c = crc32_table[(c ^ data[i]) & 0xFF] ^ (c >> 8);
  return c ^ 0xFFFFFFFFu;
}
static void write_be32(std::vector<uint8_t>& out, uint32_t v) {
  out.push_back((v >> 24) & 0xFF); out.push_back((v >> 16) & 0xFF);
  out.push_back((v >> 8) & 0xFF); out.push_back(v & 0xFF);
}
static void write_chunk(std::vector<uint8_t>& out, const char* type, const std::vector<uint8_t>& data) {
  write_be32(out, (uint32_t)data.size());
  size_t s = out.size();
  out.insert(out.end(), type, type + 4);
  out.insert(out.end(), data.begin(), data.end());
  write_be32(out, calc_crc(out.data() + s, data.size() + 4));
}
static void save_png(const std::string& path, int w, int h, const std::vector<uint8_t>& rgb) {
  std::vector<uint8_t> raw;
  raw.reserve((size_t)h * (w * 3 + 1));
  for (int y = 0; y < h; y++) {
    raw.push_back(0);
    const uint8_t* row = &rgb[(size_t)y * w * 3];
    raw.insert(raw.end(), row, row + w * 3);
  }
  uLongf compLen = compressBound((uLong)raw.size());
  std::vector<uint8_t> comp(compLen);
  compress2(comp.data(), &compLen, raw.data(), (uLong)raw.size(), 6);
  comp.resize(compLen);
  std::vector<uint8_t> png = {137, 80, 78, 71, 13, 10, 26, 10};
  std::vector<uint8_t> ihdr;
  write_be32(ihdr, w); write_be32(ihdr, h);
  ihdr.push_back(8); ihdr.push_back(2); ihdr.push_back(0); ihdr.push_back(0); ihdr.push_back(0);
  write_chunk(png, "IHDR", ihdr);
  write_chunk(png, "IDAT", comp);
  write_chunk(png, "IEND", {});
  FILE* f = fopen(path.c_str(), "wb");
  fwrite(png.data(), 1, png.size(), f);
  fclose(f);
}

static inline float hash2(int x, int y, uint32_t s) {
  uint32_t h = (uint32_t)(x * 374761393 + y * 668265263) ^ (s * 1442695041u);
  h = (h ^ (h >> 13)) * 1274126177u;
  return (float)((h ^ (h >> 16)) & 0xFFFF) / 65535.0f;
}
static float vnoise(float x, float y, int period, uint32_t s) {
  int xi = (int)floorf(x), yi = (int)floorf(y);
  float xf = x - xi, yf = y - yi;
  float u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  int x0 = ((xi % period) + period) % period, x1 = (x0 + 1) % period;
  int y0 = ((yi % period) + period) % period, y1 = (y0 + 1) % period;
  float a = hash2(x0, y0, s), b = hash2(x1, y0, s), c = hash2(x0, y1, s), d = hash2(x1, y1, s);
  return (a + (b - a) * u) + ((c + (d - c) * u) - (a + (b - a) * u)) * v;
}
static float fbm(float u, float v, int baseP, uint32_t s) {
  float val = 0, amp = 0.5f;
  int p = baseP;
  for (int o = 0; o < 4; o++) {
    val += vnoise(u * p, v * p, p, s + o * 31) * amp;
    p *= 2; amp *= 0.5f;
  }
  return val;
}
static inline uint8_t clamp8(float v) { return (uint8_t)(v < 0 ? 0 : (v > 255 ? 255 : v)); }

struct SkinSpec {
  const char* id;
  uint32_t seed;
  int mode; // 0=brushed gunmetal, 1=camo, 2=urban hex, 3=carbon, 4=chrome/gold, 5=plasma cyber
  float c1[3], c2[3], c3[3];
  float baseRough;
};

int main() {
  init_crc();
  const int N = 512;
  const std::string outDir = "/home/antigravity/mobeen-strike-ar/game-web/public/textures/skins";

  SkinSpec specs[] = {
    {"standard",        101, 0, {34, 40, 48},   {52, 60, 72},   {22, 26, 32},   0.32f},
    {"military",        202, 1, {68, 78, 56},   {46, 54, 38},   {92, 98, 74},   0.58f},
    {"desert",          303, 1, {188, 162, 118},{142, 118, 82}, {218, 198, 158},0.62f},
    {"woodland",        404, 1, {52, 74, 44},   {88, 66, 44},   {28, 36, 24},   0.60f},
    {"urban",           505, 2, {58, 66, 76},   {96, 108, 122}, {28, 34, 42},   0.46f},
    {"arctic",          606, 1, {222, 232, 242},{158, 174, 192},{102, 118, 136},0.48f},
    {"carbon",          707, 3, {22, 26, 32},   {48, 56, 68},   {14, 16, 20},   0.26f},
    {"metallic",        808, 4, {184, 196, 210},{228, 236, 244},{126, 138, 152},0.16f},
    {"plasma_animated", 909, 5, {18, 24, 38},   {0, 218, 255},  {168, 85, 247}, 0.24f},
    {"legendary_gold",  999, 4, {212, 166, 62}, {252, 224, 126},{138, 98, 24},  0.15f},
  };

  for (const auto& sp : specs) {
    std::vector<uint8_t> alb(N * N * 3), nrm(N * N * 3), rgh(N * N * 3);
    std::vector<float> hmap(N * N);

    for (int y = 0; y < N; y++) {
      for (int x = 0; x < N; x++) {
        float u = (float)x / N, v = (float)y / N;
        float n = fbm(u, v, 6, sp.seed);
        float fine = fbm(u, v, 32, sp.seed + 77);
        float r = sp.c1[0], g = sp.c1[1], b = sp.c1[2];
        float h = n * 0.5f + fine * 0.5f;
        float rough = sp.baseRough + (fine - 0.5f) * 0.14f;

        if (sp.mode == 0) {
          // Brushed gunmetal steel streaks + subtle machined edge lines
          float brush = fbm(u * 0.25f, v * 3.5f, 16, sp.seed + 9);
          r = sp.c1[0] + (brush - 0.5f) * 28.0f;
          g = sp.c1[1] + (brush - 0.5f) * 28.0f;
          b = sp.c1[2] + (brush - 0.5f) * 32.0f;
          h = brush;
        } else if (sp.mode == 1) {
          // Multi-layer organic military camouflage
          float m1 = fbm(u, v, 5, sp.seed);
          float m2 = fbm(u + 0.37f, v + 0.21f, 7, sp.seed + 55);
          const float* col = (m1 > 0.56f) ? sp.c2 : (m2 > 0.58f ? sp.c3 : sp.c1);
          r = col[0] + (fine - 0.5f) * 18.0f;
          g = col[1] + (fine - 0.5f) * 18.0f;
          b = col[2] + (fine - 0.5f) * 18.0f;
          h = fine * 0.7f + (m1 > 0.56f ? 0.25f : 0.0f);
        } else if (sp.mode == 2) {
          // Urban Digital Tactical Pixel Camo
          int gx = (x / 16), gy = (y / 16);
          float cell = hash2(gx, gy, sp.seed);
          const float* col = cell > 0.66f ? sp.c2 : cell < 0.33f ? sp.c3 : sp.c1;
          r = col[0] + (fine - 0.5f) * 14.0f;
          g = col[1] + (fine - 0.5f) * 14.0f;
          b = col[2] + (fine - 0.5f) * 14.0f;
          h = cell * 0.4f + fine * 0.6f;
        } else if (sp.mode == 3) {
          // Precision 2x2 Twill Carbon Fiber Weave
          int cx = (x / 8) & 1, cy = (y / 8) & 1;
          float diag = ((x + y) / 8) & 1 ? 1.0f : 0.0f;
          float sheen = (cx ^ cy) ? (0.35f + 0.65f * diag) : (0.15f + 0.35f * (1.0f - diag));
          r = sp.c3[0] + (sp.c2[0] - sp.c3[0]) * sheen;
          g = sp.c3[1] + (sp.c2[1] - sp.c3[1]) * sheen;
          b = sp.c3[2] + (sp.c2[2] - sp.c3[2]) * sheen;
          h = sheen;
          rough = 0.20f + (1.0f - sheen) * 0.18f;
        } else if (sp.mode == 4) {
          // Brushed Chrome / 24K Engraved Legendary Gold
          float brush = fbm(u * 0.2f, v * 4.0f, 18, sp.seed + 3);
          float engrave = (sinf(u * 3.14159f * 16.0f) * sinf(v * 3.14159f * 16.0f) > 0.72f) ? 1.0f : 0.0f;
          r = sp.c1[0] + (brush - 0.4f) * (sp.c2[0] - sp.c3[0]) * 0.55f - engrave * 34.0f;
          g = sp.c1[1] + (brush - 0.4f) * (sp.c2[1] - sp.c3[1]) * 0.55f - engrave * 28.0f;
          b = sp.c1[2] + (brush - 0.4f) * (sp.c2[2] - sp.c3[2]) * 0.55f - engrave * 12.0f;
          h = brush * 0.6f - engrave * 0.4f;
        } else {
          // Plasma Cyber Circuit Grid
          bool line = (x % 32 < 2) || (y % 32 < 2);
          float vein = powf(fmaxf(0.0f, 1.0f - fabsf(n - 0.5f) * 14.0f), 2.0f);
          r = sp.c1[0] + sp.c2[0] * vein * 0.85f + (line ? sp.c3[0] * 0.35f : 0);
          g = sp.c1[1] + sp.c2[1] * vein * 0.85f + (line ? sp.c3[1] * 0.35f : 0);
          b = sp.c1[2] + sp.c2[2] * vein * 0.85f + (line ? sp.c3[2] * 0.35f : 0);
          h = vein * 0.8f + (line ? 0.3f : 0.0f);
        }

        size_t idx = ((size_t)y * N + x) * 3;
        alb[idx] = clamp8(r); alb[idx + 1] = clamp8(g); alb[idx + 2] = clamp8(b);
        uint8_t rv = clamp8(rough * 255.0f);
        rgh[idx] = rv; rgh[idx + 1] = rv; rgh[idx + 2] = rv;
        hmap[(size_t)y * N + x] = h;
      }
    }

    // Sobel Normal Map
    for (int y = 0; y < N; y++) {
      for (int x = 0; x < N; x++) {
        auto H = [&](int dx, int dy) { return hmap[(size_t)((y + dy + N) % N) * N + ((x + dx + N) % N)]; };
        float gx = (H(1, -1) + 2 * H(1, 0) + H(1, 1)) - (H(-1, -1) + 2 * H(-1, 0) + H(-1, 1));
        float gy = (H(-1, 1) + 2 * H(0, 1) + H(1, 1)) - (H(-1, -1) + 2 * H(0, -1) + H(1, -1));
        float nx = -gx * 2.2f, ny = -gy * 2.2f, nz = 1.0f;
        float inv = 1.0f / sqrtf(nx * nx + ny * ny + nz * nz);
        size_t idx = ((size_t)y * N + x) * 3;
        nrm[idx] = clamp8((nx * inv * 0.5f + 0.5f) * 255.0f);
        nrm[idx + 1] = clamp8((ny * inv * 0.5f + 0.5f) * 255.0f);
        nrm[idx + 2] = clamp8((nz * inv * 0.5f + 0.5f) * 255.0f);
      }
    }

    save_png(outDir + "/" + sp.id + "_albedo.png", N, N, alb);
    save_png(outDir + "/" + sp.id + "_normal.png", N, N, nrm);
    save_png(outDir + "/" + sp.id + "_roughness.png", N, N, rgh);
  }
  printf("Generated 10 multi-channel 512x512 PBR weapon skin sets (30 PNG maps) in %s\n", outDir.c_str());
  return 0;
}
