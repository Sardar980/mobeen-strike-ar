// Mobeen Strike AR v7.1 — Vibrant Full-HD 1024x1024 Weapon Skin PBR Generator (C++ + zlib)
// Generates 4 vibrant colorful 1024x1024 PBR weapon skin sets (12 PNGs):
//   1. crimson_obsidian  (Red & Matte Black anodized carbon stripes)
//   2. cobalt_silver     (Cobalt Blue & Brushed Silver metallic chevrons)
//   3. amethyst_royal    (Royal Purple metallic hex-weave)
//   4. neon_cyber        (Electric Cyan & Hot Magenta neon circuit pulse)

#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <string>
#include <vector>
#include <zlib.h>

namespace fs = std::filesystem;

static uint32_t crc_table[256];
static void init_crc() {
  for (uint32_t n = 0; n < 256; ++n) {
    uint32_t c = n;
    for (int k = 0; k < 8; ++k) c = (c & 1) ? (0xedb88320U ^ (c >> 1)) : (c >> 1);
    crc_table[n] = c;
  }
}
static uint32_t calc_crc(const uint8_t* buf, size_t len) {
  uint32_t c = 0xffffffffU;
  for (size_t i = 0; i < len; ++i) c = crc_table[(c ^ buf[i]) & 0xff] ^ (c >> 8);
  return c ^ 0xffffffffU;
}
static void push_be32(std::vector<uint8_t>& out, uint32_t v) {
  out.push_back((v >> 24) & 0xff);
  out.push_back((v >> 16) & 0xff);
  out.push_back((v >> 8) & 0xff);
  out.push_back(v & 0xff);
}
static void push_chunk(std::vector<uint8_t>& out, const char type[4], const std::vector<uint8_t>& data) {
  push_be32(out, (uint32_t)data.size());
  size_t start = out.size();
  out.insert(out.end(), type, type + 4);
  out.insert(out.end(), data.begin(), data.end());
  uint32_t crc = calc_crc(out.data() + start, out.size() - start);
  push_be32(out, crc);
}
static void write_png_rgb(const std::string& path, int w, int h, const std::vector<uint8_t>& rgb) {
  std::vector<uint8_t> raw;
  raw.reserve((size_t)h * (w * 3 + 1));
  for (int y = 0; y < h; ++y) {
    raw.push_back(1); // Sub filter for superior PNG compression!
    const uint8_t* row = &rgb[(size_t)y * w * 3];
    for (int x = 0; x < w * 3; ++x) {
      uint8_t left = (x >= 3) ? row[x - 3] : 0;
      raw.push_back((uint8_t)(row[x] - left));
    }
  }
  uLongf comp_len = compressBound((uLong)raw.size());
  std::vector<uint8_t> comp(comp_len);
  compress2(comp.data(), &comp_len, raw.data(), (uLong)raw.size(), Z_BEST_COMPRESSION);
  comp.resize(comp_len);

  std::vector<uint8_t> png = {137, 80, 78, 71, 13, 10, 26, 10};
  std::vector<uint8_t> ihdr;
  push_be32(ihdr, (uint32_t)w);
  push_be32(ihdr, (uint32_t)h);
  ihdr.push_back(8); ihdr.push_back(2); ihdr.push_back(0); ihdr.push_back(0); ihdr.push_back(0);
  push_chunk(png, "IHDR", ihdr);
  push_chunk(png, "IDAT", comp);
  push_chunk(png, "IEND", {});
  std::ofstream f(path, std::ios::binary);
  f.write((const char*)png.data(), (std::streamsize)png.size());
}
static inline uint8_t clamp_u8(float v) {
  return (uint8_t)(v < 0.0f ? 0.0f : (v > 255.0f ? 255.0f : v));
}

static void save_pbr_set(const std::string& dir, const std::string& name, int S,
                         const std::vector<uint8_t>& alb,
                         const std::vector<float>& rough,
                         const std::vector<float>& height) {
  write_png_rgb(dir + "/" + name + "_albedo.png", S, S, alb);
  std::vector<uint8_t> r_rgb((size_t)S * S * 3);
  std::vector<uint8_t> n_rgb((size_t)S * S * 3);
  for (int y = 0; y < S; ++y) {
    int ym = (y - 1 + S) % S, yp = (y + 1) % S;
    for (int x = 0; x < S; ++x) {
      int xm = (x - 1 + S) % S, xp = (x + 1) % S;
      size_t idx = (size_t)y * S + x;
      uint8_t rv = clamp_u8(rough[idx] * 255.0f);
      r_rgb[idx * 3] = r_rgb[idx * 3 + 1] = r_rgb[idx * 3 + 2] = rv;
      float dx = (height[(size_t)y * S + xp] - height[(size_t)y * S + xm]) * 2.8f;
      float dy = (height[(size_t)yp * S + x] - height[(size_t)ym * S + x]) * 2.8f;
      float nx = -dx, ny = -dy, nz = 1.0f;
      float inv = 1.0f / std::sqrt(nx * nx + ny * ny + nz * nz + 1e-6f);
      n_rgb[idx * 3 + 0] = clamp_u8((nx * inv * 0.5f + 0.5f) * 255.0f);
      n_rgb[idx * 3 + 1] = clamp_u8((ny * inv * 0.5f + 0.5f) * 255.0f);
      n_rgb[idx * 3 + 2] = clamp_u8((nz * inv * 0.5f + 0.5f) * 255.0f);
    }
  }
  write_png_rgb(dir + "/" + name + "_roughness.png", S, S, r_rgb);
  write_png_rgb(dir + "/" + name + "_normal.png", S, S, n_rgb);
}

int main() {
  init_crc();
  const std::string out_dir = "/home/antigravity/mobeen-strike-ar/game-web/public/textures/skins";
  fs::create_directories(out_dir);
  const int S = 1024;
  std::vector<uint8_t> alb((size_t)S * S * 3);
  std::vector<float> rough((size_t)S * S);
  std::vector<float> height((size_t)S * S);

  // 1. crimson_obsidian (Red & Matte Black anodized carbon stripe)
  for (int y = 0; y < S; ++y) {
    float v = (float)y / S;
    for (int x = 0; x < S; ++x) {
      float u = (float)x / S;
      float grain = (std::sin(x * 0.25f + std::sin(y * 0.08f) * 2.0f) * 0.5f + 0.5f) * 0.14f;
      float weave = (float)(((x / 12) + (y / 12)) & 1);
      float diag = std::fmod(u * 3.0f + v * 2.0f, 1.0f);
      bool red_band = (diag > 0.18f && diag < 0.42f) || (diag > 0.46f && diag < 0.51f);
      size_t idx = (size_t)y * S + x;
      alb[idx * 3 + 0] = clamp_u8(red_band ? 218.0f + grain * 36.0f : 26.0f + weave * 14.0f + grain * 18.0f);
      alb[idx * 3 + 1] = clamp_u8(red_band ? 22.0f + grain * 14.0f : 28.0f + weave * 14.0f + grain * 18.0f);
      alb[idx * 3 + 2] = clamp_u8(red_band ? 34.0f + grain * 14.0f : 35.0f + weave * 16.0f + grain * 18.0f);
      rough[idx] = red_band ? 0.24f + grain * 0.18f : 0.56f - weave * 0.12f;
      height[idx] = red_band ? 0.72f : 0.35f + weave * 0.22f;
    }
  }
  save_pbr_set(out_dir, "crimson_obsidian", S, alb, rough, height);

  // 2. cobalt_silver (Cobalt Blue & Brushed Silver metallic chevrons)
  for (int y = 0; y < S; ++y) {
    float v = (float)y / S;
    for (int x = 0; x < S; ++x) {
      float u = (float)x / S;
      float grain = (std::sin(x * 0.25f + std::sin(y * 0.08f) * 2.0f) * 0.5f + 0.5f) * 0.12f;
      float chev = std::fabs(std::fmod(u * 4.0f, 1.0f) - 0.5f) * 2.0f;
      bool silver = std::fmod(v * 3.0f + chev * 0.45f, 1.0f) > 0.52f;
      float brush = std::sin(x * 0.9f + y * 0.03f) * 14.0f;
      size_t idx = (size_t)y * S + x;
      alb[idx * 3 + 0] = clamp_u8(silver ? 206.0f + brush : 20.0f + brush * 0.4f);
      alb[idx * 3 + 1] = clamp_u8(silver ? 216.0f + brush : 96.0f + brush * 0.7f);
      alb[idx * 3 + 2] = clamp_u8(silver ? 232.0f + brush : 222.0f + brush);
      rough[idx] = silver ? 0.16f + grain * 0.12f : 0.28f + grain * 0.15f;
      height[idx] = (silver ? 0.68f : 0.42f) + brush * 0.008f;
    }
  }
  save_pbr_set(out_dir, "cobalt_silver", S, alb, rough, height);

  // 3. amethyst_royal (Royal Purple metallic hex-weave)
  for (int y = 0; y < S; ++y) {
    for (int x = 0; x < S; ++x) {
      float grain = (std::sin(x * 0.22f + std::sin(y * 0.09f) * 1.8f) * 0.5f + 0.5f) * 0.12f;
      float hx = x / 36.0f, hy = y / 31.17f;
      float hd = std::fabs(std::sin(hx * 3.1415926f) * std::sin(hy * 3.1415926f + ((int)hx % 2) * 1.570796f));
      bool edge = hd < 0.14f;
      size_t idx = (size_t)y * S + x;
      alb[idx * 3 + 0] = clamp_u8(edge ? 200.0f + grain * 40.0f : 102.0f + hd * 60.0f);
      alb[idx * 3 + 1] = clamp_u8(edge ? 120.0f + grain * 30.0f : 34.0f + hd * 32.0f);
      alb[idx * 3 + 2] = clamp_u8(edge ? 250.0f : 182.0f + hd * 64.0f);
      rough[idx] = edge ? 0.18f : 0.34f + hd * 0.16f;
      height[idx] = edge ? 0.85f : 0.45f + hd * 0.25f;
    }
  }
  save_pbr_set(out_dir, "amethyst_royal", S, alb, rough, height);

  // 4. neon_cyber (Electric Cyan & Hot Magenta neon circuit pulse)
  for (int y = 0; y < S; ++y) {
    for (int x = 0; x < S; ++x) {
      float weave = (float)(((x / 10) + (y / 10)) & 1);
      int gx = std::abs((x % 96) - 48);
      int gy = std::abs((y % 96) - 48);
      int gd = std::abs(((x + y) % 128) - 64);
      bool cyan_line = (gx < 5) || (gd < 4);
      bool mag_line = (gy < 5) && !cyan_line;
      size_t idx = (size_t)y * S + x;
      alb[idx * 3 + 0] = clamp_u8(mag_line ? 255.0f : (cyan_line ? 18.0f : 20.0f + weave * 12.0f));
      alb[idx * 3 + 1] = clamp_u8(mag_line ? 36.0f : (cyan_line ? 242.0f : 24.0f + weave * 12.0f));
      alb[idx * 3 + 2] = clamp_u8(mag_line ? 172.0f : (cyan_line ? 255.0f : 38.0f + weave * 16.0f));
      rough[idx] = (cyan_line || mag_line) ? 0.14f : 0.42f - weave * 0.08f;
      height[idx] = (cyan_line || mag_line) ? 0.88f : 0.36f + weave * 0.18f;
    }
  }
  save_pbr_set(out_dir, "neon_cyber", S, alb, rough, height);

  std::printf("Generated 4 vibrant 1024x1024 PBR weapon skin sets (12 PNGs) cleanly!\n");
  return 0;
}
