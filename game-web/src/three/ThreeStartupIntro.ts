// Mobeen Strike AR v8.1.2 — Cinematic 3D Metallic Logo & Developer Credit Intro Engine
// CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS
// Renders a real Three.js WebGL2 3D rotating metallic logo slab, tactical emblem crest,
// embossed 3D developer credit plaque, dynamic sweeping studio spotlights, volumetric smoke,
// and golden-amber particle embers synchronized with music_startup_cinematic.wav.

import * as THREE from 'three';

function createMetallicTypographyTextures(
  lines: Array<{ text: string; size: number; y: number; color: string; weight?: string }>,
  width: number,
  height: number
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const cColor = document.createElement('canvas');
  cColor.width = width;
  cColor.height = height;
  const ctx = cColor.getContext('2d')!;

  // Dark gunmetal brushed steel base
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#0d121a');
  bgGrad.addColorStop(0.5, '#171f2b');
  bgGrad.addColorStop(1, '#090d14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal brushed-metal lines
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Machined metallic bevel border
  ctx.strokeStyle = 'rgba(218, 174, 78, 0.78)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, width - 20, height - 20);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Bump + Roughness canvases for true 3D raised metallic lettering catchlight
  const cBump = document.createElement('canvas');
  cBump.width = width;
  cBump.height = height;
  const bCtx = cBump.getContext('2d')!;
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, width, height);
  bCtx.strokeStyle = '#c8c8c8';
  bCtx.lineWidth = 8;
  bCtx.strokeRect(10, 10, width - 20, height - 20);

  const cRough = document.createElement('canvas');
  cRough.width = width;
  cRough.height = height;
  const rCtx = cRough.getContext('2d')!;
  rCtx.fillStyle = '#909090';
  rCtx.fillRect(0, 0, width, height);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';
  rCtx.textAlign = 'center';
  rCtx.textBaseline = 'middle';

  for (const l of lines) {
    const font = `${l.weight || '900'} ${l.size}px "Segoe UI", system-ui, -apple-system, sans-serif`;
    ctx.font = font;
    bCtx.font = font;
    rCtx.font = font;

    // Deep drop shadow for embossed 3D relief
    ctx.fillStyle = 'rgba(0,0,0,0.88)';
    ctx.fillText(l.text, width / 2 + 4, l.y + 5);

    // Metallic gradient fill
    const tGrad = ctx.createLinearGradient(0, l.y - l.size * 0.55, 0, l.y + l.size * 0.55);
    if (l.color === 'gold') {
      tGrad.addColorStop(0, '#fff4cc');
      tGrad.addColorStop(0.32, '#f5c85b');
      tGrad.addColorStop(0.6, '#b88326');
      tGrad.addColorStop(1, '#ffe699');
    } else if (l.color === 'steel') {
      tGrad.addColorStop(0, '#ffffff');
      tGrad.addColorStop(0.45, '#cbd5e1');
      tGrad.addColorStop(0.7, '#64748b');
      tGrad.addColorStop(1, '#f1f5f9');
    } else {
      tGrad.addColorStop(0, '#fde68a');
      tGrad.addColorStop(1, '#d97706');
    }
    ctx.fillStyle = tGrad;
    ctx.fillText(l.text, width / 2, l.y);

    // Crisp white specular bevel rim
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeText(l.text, width / 2, l.y);

    bCtx.fillStyle = '#ffffff';
    bCtx.fillText(l.text, width / 2, l.y);

    rCtx.fillStyle = '#222222'; // polished mirror-metallic lettering
    rCtx.fillText(l.text, width / 2, l.y);
  }

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(cBump);
  const roughnessMap = new THREE.CanvasTexture(cRough);
  return { map, bumpMap, roughnessMap };
}

export class ThreeStartupIntro {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private logoGroup = new THREE.Group();
  private creditGroup = new THREE.Group();
  private emblemRing: THREE.Mesh;
  private sweepLight: THREE.SpotLight;
  private rimLight: THREE.PointLight;
  private embers: THREE.Points;
  private smokeSprites: Array<{ mesh: THREE.Mesh; baseX: number; baseY: number; speed: number; phase: number }> = [];
  private canvas: HTMLCanvasElement;
  private clock = new THREE.Clock();
  private elapsed = 0;
  private rafId = 0;
  private disposed = false;
  private skipped = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    this.renderer.shadowMap.enabled = true;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x04070d, 0.055);

    this.camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
    this.camera.position.set(0, 0.15, 7.6);
    this.camera.lookAt(0, 0.05, 0);

    // Cinematic studio lighting rig
    this.scene.add(new THREE.AmbientLight(0x283548, 0.9));
    const key = new THREE.DirectionalLight(0xfff1d6, 2.4);
    key.position.set(4, 5, 6);
    this.scene.add(key);

    this.sweepLight = new THREE.SpotLight(0xfacc15, 18, 22, Math.PI / 4, 0.45, 1.2);
    this.sweepLight.position.set(-5.5, 2.5, 5.2);
    this.sweepLight.target.position.set(0, 0.2, 0);
    this.scene.add(this.sweepLight, this.sweepLight.target);

    this.rimLight = new THREE.PointLight(0x38bdf8, 8.5, 16);
    this.rimLight.position.set(4.5, -1.8, -2.5);
    this.scene.add(this.rimLight);

    // 1. 3D Rotating Metallic MOBEEN STRIKE AR Logo Assembly
    const logoTex = createMetallicTypographyTextures(
      [
        { text: 'MOBEEN STRIKE AR', size: 84, y: 122, color: 'gold', weight: '900' },
        { text: 'TACTICAL MILITARY FPS  •  VERSION 8.1.3', size: 28, y: 198, color: 'steel', weight: '700' },
      ],
      1024,
      256
    );
    const goldEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd4a64a,
      metalness: 0.92,
      roughness: 0.24,
    });
    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1c2430,
      metalness: 0.86,
      roughness: 0.3,
    });
    const logoFaceMat = new THREE.MeshStandardMaterial({
      map: logoTex.map,
      bumpMap: logoTex.bumpMap,
      bumpScale: 0.04,
      roughnessMap: logoTex.roughnessMap,
      metalness: 0.88,
      roughness: 0.28,
    });

    // Main 3D Metallic Logo Slab (6 faces: metallic brushed edge + embossed front & back)
    const logoSlab = new THREE.Mesh(
      new THREE.BoxGeometry(4.35, 1.08, 0.22),
      [goldEdgeMat, goldEdgeMat, goldEdgeMat, goldEdgeMat, logoFaceMat, logoFaceMat]
    );
    logoSlab.castShadow = true;
    this.logoGroup.add(logoSlab);

    // Machined beveled top & bottom metallic framing rails
    const railGeo = new THREE.BoxGeometry(4.52, 0.065, 0.28);
    const topRail = new THREE.Mesh(railGeo, goldEdgeMat);
    topRail.position.y = 0.56;
    const botRail = new THREE.Mesh(railGeo, goldEdgeMat);
    botRail.position.y = -0.56;
    this.logoGroup.add(topRail, botRail);

    // Flanking tactical diamond wing chevrons
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldEdgeMat);
      wing.scale.set(0.65, 1.85, 0.45);
      wing.position.set(side * 2.38, 0, 0);
      this.logoGroup.add(wing);
    }

    // Rotating background tactical gyro ring behind the 3D logo
    this.emblemRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.032, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0xf5c85b,
        emissive: 0xb45309,
        emissiveIntensity: 0.35,
        metalness: 0.9,
        roughness: 0.22,
      })
    );
    this.emblemRing.position.z = -0.35;
    this.logoGroup.add(this.emblemRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.016, 8, 48), darkTitaniumMat);
    innerRing.position.z = -0.32;
    this.logoGroup.add(innerRing);

    this.logoGroup.position.set(0, 0.62, 0);
    this.scene.add(this.logoGroup);

    // 2. 3D Rotating Developer Credit Plaque ("CREATED BY SARDAR MOBEEN / MOBEEN DIGITAL SOLUTIONS")
    const creditTex = createMetallicTypographyTextures(
      [
        { text: 'CREATED BY SARDAR MOBEEN', size: 46, y: 82, color: 'gold', weight: '900' },
        { text: 'MOBEEN DIGITAL SOLUTIONS', size: 30, y: 150, color: 'steel', weight: '800' },
      ],
      1024,
      220
    );
    const creditFaceMat = new THREE.MeshStandardMaterial({
      map: creditTex.map,
      bumpMap: creditTex.bumpMap,
      bumpScale: 0.03,
      roughnessMap: creditTex.roughnessMap,
      metalness: 0.86,
      roughness: 0.3,
    });
    const creditSlab = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 0.7, 0.14),
      [goldEdgeMat, goldEdgeMat, goldEdgeMat, goldEdgeMat, creditFaceMat, creditFaceMat]
    );
    this.creditGroup.add(creditSlab);
    this.creditGroup.position.set(0, -0.58, 0.15);
    this.creditGroup.scale.setScalar(0.001);
    this.scene.add(this.creditGroup);

    // 3. Atmospheric Volumetric Smoke Planes
    const smokeCanvas = document.createElement('canvas');
    smokeCanvas.width = 128;
    smokeCanvas.height = 128;
    const sCtx = smokeCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
    sGrad.addColorStop(0, 'rgba(148, 163, 184, 0.22)');
    sGrad.addColorStop(0.55, 'rgba(51, 65, 85, 0.1)');
    sGrad.addColorStop(1, 'rgba(5, 9, 16, 0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 128, 128);
    const smokeTex = new THREE.CanvasTexture(smokeCanvas);

    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: smokeTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.45,
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(5.5 + (i % 4) * 1.4, 3.8 + (i % 3) * 1.1), mat);
      const bx = ((i % 7) - 3) * 2.1;
      const by = (Math.floor(i / 7) - 0.5) * 2.2;
      m.position.set(bx, by, -2.2 - (i % 4) * 0.9);
      this.scene.add(m);
      this.smokeSprites.push({ mesh: m, baseX: bx, baseY: by, speed: 0.16 + (i % 5) * 0.04, phase: i * 1.1 });
    }

    // 4. Floating Golden/Amber Tactical Sparks & Dust Particles
    const pCount = 160;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 12;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    this.embers = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xfacc15, size: 0.055, transparent: true, opacity: 0.72 })
    );
    this.scene.add(this.embers);

    this.resize();
    window.addEventListener('resize', this.resize);
    this.animate();
  }

  public skipToReady(): void {
    this.skipped = true;
    this.elapsed = Math.max(this.elapsed, 4.5);
  }

  private resize = (): void => {
    if (this.disposed) return;
    const w = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const h = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;
    const t = this.elapsed;

    // Cinematic camera dolly-in (7.6 -> 5.2)
    const camProgress = Math.min(1, t / 3.0);
    const ease = 1 - Math.pow(1 - camProgress, 3);
    this.camera.position.z = 7.6 - ease * 2.35;
    this.camera.position.x = Math.sin(t * 0.45) * 0.18;
    this.camera.lookAt(0, 0.12, 0);

    // Smooth 3D metallic rotation of MOBEEN STRIKE AR logo
    if (t < 2.2 && !this.skipped) {
      const p = t / 2.2;
      const e = 1 - Math.pow(1 - p, 3);
      this.logoGroup.rotation.y = (1 - e) * Math.PI * 1.15;
      this.logoGroup.rotation.x = (1 - e) * -0.35;
      this.logoGroup.scale.setScalar(0.55 + e * 0.45);
    } else {
      // Continuous majestic 3D metallic showcase tilt/rotation
      this.logoGroup.scale.setScalar(1);
      this.logoGroup.rotation.y = Math.sin((t - 2.2) * 0.75) * 0.34;
      this.logoGroup.rotation.x = Math.cos((t - 2.2) * 0.55) * 0.08;
    }

    this.emblemRing.rotation.z = t * 0.38;
    this.emblemRing.rotation.y = Math.sin(t * 0.5) * 0.25;

    // 3D Developer Credit Plaque reveal at t = 1.4s
    const cT = Math.max(0, t - 1.4);
    const cEase = Math.min(1, cT / 1.3);
    const cSmooth = 1 - Math.pow(1 - cEase, 3);
    this.creditGroup.scale.setScalar(Math.max(0.001, cSmooth));
    this.creditGroup.rotation.x = (1 - cSmooth) * (Math.PI * 0.55);
    this.creditGroup.rotation.y = Math.sin(t * 0.65 + 0.8) * 0.22;

    // Sweeping metallic specular spotlight across logo lettering
    this.sweepLight.position.x = Math.sin(t * 1.15) * 5.8;
    this.sweepLight.position.y = 1.6 + Math.cos(t * 0.7) * 1.1;

    // Drift smoke & floating embers
    for (const s of this.smokeSprites) {
      s.mesh.position.x = s.baseX + Math.sin(t * s.speed + s.phase) * 0.9;
      s.mesh.position.y = s.baseY + Math.cos(t * s.speed * 0.8 + s.phase) * 0.35;
    }
    const pos = this.embers.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) + dt * (0.28 + (i % 5) * 0.06);
      if (y > 3.2) y = -3.2;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
    this.renderer.dispose();
  }
}
