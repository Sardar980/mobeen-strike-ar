// Mobeen Strike AR — Procedural PBR Material Library & IBL Environment Reflections
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Generates cached, memory-conscious (256x256) brushed steel, stippled polymer, ripstop fabric,
// architectural concrete, weathered asphalt, and PMREM environment reflection maps for Android GPUs.

import * as THREE from 'three';

const texCache = new Map<string, THREE.CanvasTexture>();

function cachedTex(key: string, size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.CanvasTexture {
  const fullKey = `${key}_${size}_${repeat}`;
  const hit = texCache.get(fullKey);
  if (hit) return hit;

  if (typeof document === 'undefined') {
    const empty = new THREE.CanvasTexture({} as HTMLCanvasElement);
    return empty;
  }

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) draw(ctx, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (repeat !== 1) tex.repeat.set(repeat, repeat);
  tex.needsUpdate = true;
  texCache.set(fullKey, tex);
  return tex;
}

/** Brushed gunmetal micro-machining grain + panel bevel lines (for bump & roughness variation) */
export function getBrushedMetalBump(): THREE.CanvasTexture {
  return cachedTex('brushed_metal_bump', 256, (ctx, s) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 2) {
      const shade = 112 + Math.floor(Math.sin(y * 1.7) * 14 + (y % 7) * 3);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, s, 1);
    }
    // Precision milled panel seams & bolts
    ctx.strokeStyle = '#383838';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, s - 16, s - 16);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.5);
    ctx.lineTo(s, s * 0.5);
    ctx.stroke();
    ctx.fillStyle = '#b8b8b8';
    for (const [x, y] of [[20, 20], [s - 20, 20], [20, s - 20], [s - 20, s - 20]]) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

/** Diamond-stippled polymer / carbon-fiber grip bump map */
export function getPolymerGripBump(): THREE.CanvasTexture {
  return cachedTex('polymer_grip_bump', 128, (ctx, s) => {
    ctx.fillStyle = '#555555';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#aaaaaa';
    const step = 8;
    for (let y = 0; y < s; y += step) {
      for (let x = 0; x < s; x += step) {
        const ox = (y / step) % 2 === 0 ? 0 : step / 2;
        ctx.fillRect((x + ox) % s, y, 3, 3);
      }
    }
  }, 3);
}

/** Ripstop tactical fabric weave (for military uniforms, plate carriers, gloves) */
export function getTacticalFabricTexture(baseHex = '#2a332d', accentHex = '#1d2420'): THREE.CanvasTexture {
  return cachedTex(`fabric_${baseHex}_${accentHex}`, 256, (ctx, s) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, s, s);
    // Subtle urban/woodland tactical pattern patches
    ctx.fillStyle = accentHex;
    for (let i = 0; i < 28; i++) {
      const rx = (i * 53) % s;
      const ry = (i * 97) % s;
      const rw = 22 + (i % 4) * 14;
      const rh = 16 + ((i * 3) % 4) * 10;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(rx, ry, rw, rh);
    }
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    for (let i = 0; i < s; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, s);
      ctx.moveTo(0, i);
      ctx.lineTo(s, i);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, 2);
}

/** Architectural weathered concrete texture for buildings, interior rooms, and barriers */
export function getConcreteTexture(tint = '#6b727a', repeat = 2): THREE.CanvasTexture {
  return cachedTex(`concrete_${tint}`, 256, (ctx, s) => {
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, s, s);
    // Fine concrete speckle & weathering streaks
    for (let i = 0; i < 650; i++) {
      const x = (i * 73) % s;
      const y = (i * 139) % s;
      const v = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.09)';
      ctx.fillStyle = v;
      ctx.fillRect(x, y, 2 + (i % 4), 2 + (i % 3));
    }
    // Concrete slab form-tie lines
    ctx.strokeStyle = 'rgba(0,0,0,0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, s - 2, s / 2 - 2);
    ctx.strokeRect(1, s / 2 + 1, s - 2, s / 2 - 2);
  }, repeat);
}

/** Tactical road asphalt texture with subtle aggregate grain */
export function getAsphaltTexture(repeat = 8): THREE.CanvasTexture {
  return cachedTex('asphalt_road', 256, (ctx, s) => {
    ctx.fillStyle = '#262a30';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const x = (i * 61) % s;
      const y = (i * 113) % s;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.14)';
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.25);
    ctx.lineTo(s, s * 0.27);
    ctx.stroke();
  }, repeat);
}

/** Military armor steel floor plate / supply crate texture with rivets & hazard trim */
export function getSteelPlateTexture(repeat = 2): THREE.CanvasTexture {
  return cachedTex('steel_plate', 256, (ctx, s) => {
    ctx.fillStyle = '#2c3440';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#141920';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, s - 8, s - 8);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, s - 20, s - 20);
    // Corner rivets
    ctx.fillStyle = '#556070';
    for (const [rx, ry] of [[18, 18], [s - 18, 18], [18, s - 18], [s - 18, s - 18]]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }, repeat);
}

/**
 * Builds a realistic PMREM Image-Based Lighting (IBL) reflection map using Three.js PMREMGenerator.
 * Gives gunmetal, scopes, helmets, and vehicles genuine metallic specular reflections at tiny memory cost.
 */
export function applyTacticalEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene): void {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x162235);

    // Overhead warm-daylight studio/sky light panels
    const panelGeo = new THREE.PlaneGeometry(16, 16);
    const skyPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xeef5ff, side: THREE.DoubleSide }));
    skyPanel.position.set(0, 10, 0);
    skyPanel.rotation.x = Math.PI / 2;
    envScene.add(skyPanel);

    // Warm sun key reflection strip
    const sunPanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ color: 0xffe4b5, side: THREE.DoubleSide }));
    sunPanel.position.set(10, 6, 8);
    sunPanel.lookAt(0, 0, 0);
    envScene.add(sunPanel);

    // Cool tactical steel rim strip
    const rimPanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ color: 0x67b7e1, side: THREE.DoubleSide }));
    rimPanel.position.set(-10, 4, -8);
    rimPanel.lookAt(0, 0, 0);
    envScene.add(rimPanel);

    // Dark ground bounce plane
    const groundPanel = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0x1c2026, side: THREE.DoubleSide }));
    groundPanel.position.set(0, -8, 0);
    groundPanel.rotation.x = Math.PI / 2;
    envScene.add(groundPanel);

    const rt = pmrem.fromScene(envScene, 0.04);
    scene.environment = rt.texture;
    pmrem.dispose();
  } catch {
    // Graceful skip in headless environments without full WebGL extensions
  }
}
