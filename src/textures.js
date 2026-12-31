import * as THREE from 'three';

const textureCache = new Map();

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/**
 * Generates a realistic procedural fur / coat texture + matching bump map.
 */
export function createFurTextures({
  id,
  baseColor,
  undercoatColor,
  highlightColor,
  pattern = 'solid', // 'solid' | 'tabby' | 'spotted' | 'ringed' | 'feathers' | 'owl' | 'sleek'
  patternColor = '#222222',
  seed = 42,
  size = 256,
}) {
  const key = `fur_${id}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const rand = seededRandom(seed);
  const colorCanvas = makeCanvas(size, size);
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = makeCanvas(size, size);
  const bCtx = bumpCanvas.getContext('2d');

  // Base fill
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle organic mottling
  for (let i = 0; i < 180; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 28;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, i % 2 === 0 ? undercoatColor : highlightColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Special coat markings
  if (pattern === 'tabby' || pattern === 'striped') {
    ctx.strokeStyle = pattern === 'striped' ? '#141416' : patternColor;
    ctx.lineCap = 'round';
    const count = pattern === 'striped' ? 11 : 9;
    for (let stripe = 0; stripe < count; stripe++) {
      const yBase = (stripe / count) * size;
      ctx.globalAlpha = pattern === 'striped' ? 0.85 : 0.55;
      ctx.lineWidth = pattern === 'striped' ? 7 + rand() * 8 : 6 + rand() * 7;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 14) {
        const y = yBase + Math.sin(x * 0.055 + stripe * 1.3) * (pattern === 'striped' ? 10 : 8);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'spotted') {
    // Harbor seal / cheetah / giraffe realistic dappled spots & rings
    for (let i = 0; i < 95; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rx = 3 + rand() * 9;
      const ry = 2.5 + rand() * 7;
      const angle = rand() * Math.PI;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = 0.35 + rand() * 0.3;
      ctx.fillStyle = i % 3 === 0 ? highlightColor : patternColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'ringed') {
    // Red panda ringed tail stripes
    const rings = 7;
    const band = size / rings;
    for (let i = 0; i < rings; i++) {
      ctx.fillStyle = i % 2 === 0 ? patternColor : baseColor;
      ctx.globalAlpha = 0.72;
      ctx.fillRect(0, i * band, size, band * 0.55);
    }
    ctx.globalAlpha = 1;
  } else if (pattern === 'feathers' || pattern === 'owl') {
    // Overlapping layered feather barbs
    const rows = pattern === 'owl' ? 14 : 16;
    const cols = pattern === 'owl' ? 10 : 12;
    const fh = size / rows;
    const fw = size / cols;
    for (let r = 0; r < rows + 1; r++) {
      for (let c = -1; c < cols + 1; c++) {
        const cx = (c + (r % 2) * 0.5) * fw;
        const cy = r * fh;
        ctx.fillStyle = (r + c) % 3 === 0 ? undercoatColor : baseColor;
        ctx.beginPath();
        ctx.ellipse(cx, cy, fw * 0.58, fh * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = patternColor;
        ctx.globalAlpha = pattern === 'owl' ? 0.35 : 0.48;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Feather rachis (central quill) & tip speckle
        ctx.beginPath();
        ctx.moveTo(cx, cy - fh * 0.55);
        ctx.lineTo(cx, cy + fh * 0.55);
        ctx.stroke();

        if (pattern === 'owl' && rand() > 0.45) {
          ctx.fillStyle = highlightColor;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          ctx.arc(cx, cy + fh * 0.25, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        bCtx.fillStyle = '#a8a8a8';
        bCtx.beginPath();
        bCtx.ellipse(cx, cy, fw * 0.52, fh * 0.65, 0, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.strokeStyle = '#404040';
        bCtx.lineWidth = 1.5;
        bCtx.stroke();
      }
    }
  } else if (pattern === 'scales') {
    // Realistic overlapping diamond reptilian scales with glossy ridges
    const rows = 16;
    const cols = 14;
    const sh = size / rows;
    const sw = size / cols;
    for (let r = -1; r < rows + 2; r++) {
      for (let c = -1; c < cols + 2; c++) {
        const cx = (c + (r % 2) * 0.5) * sw;
        const cy = r * sh;
        const isBand = (r % 5 === 0 || r % 5 === 1) && (c % 3 === 0);
        ctx.fillStyle = isBand ? patternColor : (r + c) % 2 === 0 ? baseColor : undercoatColor;
        ctx.beginPath();
        ctx.moveTo(cx, cy - sh * 0.65);
        ctx.lineTo(cx + sw * 0.55, cy);
        ctx.lineTo(cx, cy + sh * 0.65);
        ctx.lineTo(cx - sw * 0.55, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(15,30,12,0.55)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        bCtx.fillStyle = '#c2c2c2';
        bCtx.beginPath();
        bCtx.moveTo(cx, cy - sh * 0.55);
        bCtx.lineTo(cx + sw * 0.48, cy);
        bCtx.lineTo(cx, cy + sh * 0.55);
        bCtx.lineTo(cx - sw * 0.48, cy);
        bCtx.closePath();
        bCtx.fill();
        bCtx.strokeStyle = '#363636';
        bCtx.lineWidth = 1.5;
        bCtx.stroke();
      }
    }
  }

  // Micro fur / hair / feather strand detail (crisp high-speed procedural coat)
  const strandCount = pattern === 'sleek' ? 850 : 1200;
  const strandLen = pattern === 'sleek' ? 8 : 11;
  for (let i = 0; i < strandCount; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const dx = (rand() - 0.5) * 2.2;
    const dy = strandLen * (0.6 + rand() * 0.6);

    const pick = rand();
    ctx.strokeStyle =
      pick < 0.38 ? undercoatColor : pick < 0.72 ? highlightColor : baseColor;
    ctx.globalAlpha = pattern === 'sleek' ? 0.32 : 0.48;
    ctx.lineWidth = pattern === 'sleek' ? 1.0 : 1.25;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();

    bCtx.strokeStyle = pick < 0.5 ? '#d0d0d0' : '#505050';
    bCtx.globalAlpha = 0.42;
    bCtx.lineWidth = 1.05;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + dx, y + dy);
    bCtx.stroke();
  }
  ctx.globalAlpha = 1;
  bCtx.globalAlpha = 1;

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  const result = { map, bumpMap };
  textureCache.set(key, result);
  return result;
}

/**
 * Generates realistic layered animal eye texture (iris + pupil + radial fibers).
 */
export function createEyeTexture(irisColor = '#c8832a', slitPupil = false) {
  const key = `eye_${irisColor}_${slitPupil}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 128;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  // Sclera / dark outer limbal ring
  ctx.fillStyle = '#151210';
  ctx.fillRect(0, 0, size, size);

  // Outer iris gradient
  const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 52);
  grad.addColorStop(0, irisColor);
  grad.addColorStop(0.75, irisColor);
  grad.addColorStop(1, '#11100e');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fill();

  // Radial iris fibers
  ctx.strokeStyle = 'rgba(255,245,215,0.22)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
    ctx.lineTo(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
    ctx.stroke();
  }

  // Pupil
  ctx.fillStyle = '#060606';
  ctx.beginPath();
  if (slitPupil) {
    ctx.ellipse(cx, cy, 11, 34, 0, 0, Math.PI * 2);
  } else {
    ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  }
  ctx.fill();

  // Specular catchlight dots for vivid lifelike eyes
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.ellipse(cx - 14, cy - 16, 10, 7, -0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.arc(cx + 15, cy + 14, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates crisp readable 3D signs & educational zoo plaques!
 */
export function createSignTexture(title, subtitle = '', bg = '#1e4d36', accent = '#f2d388') {
  const key = `sign_${title}_${subtitle}_${bg}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const c = makeCanvas(512, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 192);

  // Subtle wood/brushed sheen & border frame
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 172);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 472, 152);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, subtitle ? 74 : 96, 456);

  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, 256, 128, 456);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates seamless environment textures (wood, bark, asphalt, cobblestone, stone_wall, glass_tower, soil, water, brick).
 */
export function createEnvTexture(kind) {
  const key = `env_${kind}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rand = seededRandom(kind.split('').reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7));

  if (kind === 'wood') {
    ctx.fillStyle = '#9c6e44';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 3) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(65,40,18,0.16)' : 'rgba(215,175,130,0.12)';
      ctx.fillRect(0, y, size, 2 + rand() * 2);
    }
    ctx.strokeStyle = 'rgba(45,25,10,0.35)';
    ctx.lineWidth = 2;
    for (let x = 0; x < size; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  } else if (kind === 'bark') {
    ctx.fillStyle = '#533b28';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 480; i++) {
      const x = rand() * size;
      const y = rand() * size;
      ctx.fillStyle = rand() > 0.45 ? '#3b281a' : '#6c503a';
      ctx.fillRect(x, y, 2 + rand() * 5, 14 + rand() * 34);
    }
  } else if (kind === 'asphalt') {
    ctx.fillStyle = '#383c44';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 4200; i++) {
      const v = 38 + Math.floor(rand() * 48);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(rand() * size, rand() * size, 2, 2);
    }
    // Subtle road aggregate cracks
    ctx.strokeStyle = 'rgba(18,20,24,0.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      let x = rand() * size;
      let y = rand() * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (rand() - 0.5) * 30;
        y += (rand() - 0.5) * 30;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (kind === 'cobblestone') {
    ctx.fillStyle = '#6c6860';
    ctx.fillRect(0, 0, size, size);
    const rh = 24;
    const cw = 32;
    for (let r = 0; r < Math.ceil(size / rh); r++) {
      const off = (r % 2) * (cw / 2);
      for (let col = -1; col < Math.ceil(size / cw) + 1; col++) {
        const tone = 152 + Math.floor((rand() - 0.5) * 34);
        const warm = Math.floor(rand() * 14);
        ctx.fillStyle = `rgb(${tone + warm},${tone + warm - 4},${tone - 10})`;
        ctx.beginPath();
        ctx.roundRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4, 5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(42,38,34,0.45)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  } else if (kind === 'stone_wall') {
    ctx.fillStyle = '#8b8378';
    ctx.fillRect(0, 0, size, size);
    const rh = 32;
    for (let r = 0; r < size / rh; r++) {
      let x = -(r % 2) * 28;
      while (x < size) {
        const w = 38 + Math.floor(rand() * 34);
        const tone = 156 + Math.floor((rand() - 0.5) * 38);
        ctx.fillStyle = `rgb(${tone + 10},${tone + 4},${tone - 6})`;
        ctx.fillRect(x + 2, r * rh + 2, w - 4, rh - 4);
        ctx.strokeStyle = 'rgba(52,46,38,0.42)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, r * rh + 2, w - 4, rh - 4);
        x += w;
      }
    }
  } else if (kind === 'glass_tower') {
    ctx.fillStyle = '#1e2c3a';
    ctx.fillRect(0, 0, size, size);
    const cols = 8;
    const rows = 12;
    const pw = size / cols;
    const ph = size / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const lit = rand() > 0.62;
        const grad = ctx.createLinearGradient(col * pw, r * ph, col * pw, (r + 1) * ph);
        if (lit) {
          grad.addColorStop(0, '#c2dff0');
          grad.addColorStop(1, '#f0d89e');
        } else {
          grad.addColorStop(0, '#4f7394');
          grad.addColorStop(1, '#263a4d');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(col * pw + 2, r * ph + 3, pw - 4, ph - 5);
      }
    }
  } else if (kind === 'floor') {
    ctx.fillStyle = '#c89b6e';
    ctx.fillRect(0, 0, size, size);
    const plankH = 32;
    for (let r = 0; r < size / plankH; r++) {
      const shade = Math.floor((rand() - 0.5) * 18);
      ctx.fillStyle = `rgb(${198 + shade},${150 + shade},${104 + shade})`;
      ctx.fillRect(0, r * plankH, size, plankH - 1);
      ctx.fillStyle = 'rgba(70,42,20,0.22)';
      ctx.fillRect(0, r * plankH + plankH - 1, size, 1.5);
    }
  } else if (kind === 'soil') {
    ctx.fillStyle = '#4e3522';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2400; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1 + rand() * 3.5;
      ctx.fillStyle =
        rand() < 0.4 ? '#382315' : rand() < 0.78 ? '#65462e' : '#80644a';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'water') {
    ctx.fillStyle = '#1b85a8';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 180; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rx = 10 + rand() * 24;
      const ry = 4 + rand() * 10;
      ctx.strokeStyle = 'rgba(205,248,255,0.26)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rand() * 0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (kind === 'brick') {
    ctx.fillStyle = '#b45a44';
    ctx.fillRect(0, 0, size, size);
    const bh = 24;
    const bw = 48;
    for (let r = 0; r < size / bh; r++) {
      const offset = (r % 2) * (bw / 2);
      for (let col = -1; col < size / bw + 1; col++) {
        const s = Math.floor((rand() - 0.5) * 24);
        ctx.fillStyle = `rgb(${176 + s},${88 + s},${66 + s})`;
        ctx.fillRect(col * bw + offset + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }
  } else if (kind === 'shingles') {
    // Realistic overlapping architectural asphalt roof shingles with mineral grit & shadow seams
    ctx.fillStyle = '#3d3938';
    ctx.fillRect(0, 0, size, size);
    const rows = 12;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols + 1; col++) {
        const tone = 68 + Math.floor((rand() - 0.5) * 24);
        const warm = Math.floor((rand() - 0.4) * 10);
        const x = col * cw + off;
        const y = r * rh;
        const g = ctx.createLinearGradient(x, y, x, y + rh);
        g.addColorStop(0, `rgb(${tone - 12 + warm},${tone - 14 + warm},${tone - 12})`);
        g.addColorStop(0.75, `rgb(${tone + 8 + warm},${tone + 5 + warm},${tone + 4})`);
        g.addColorStop(1, `rgb(${tone - 22},${tone - 24},${tone - 22})`);
        ctx.fillStyle = g;
        ctx.fillRect(x + 1, y + 1, cw - 2, rh - 1.5);
        // Dark overlap shadow line beneath each shingle course
        ctx.fillStyle = 'rgba(12,11,11,0.62)';
        ctx.fillRect(x, y + rh - 2.2, cw, 2.2);
        // Vertical tab notch
        ctx.fillStyle = 'rgba(15,14,14,0.52)';
        ctx.fillRect(x, y, 2, rh);
      }
    }
    // Fine roof mineral granules
    for (let i = 0; i < 2400; i++) {
      const v = 42 + Math.floor(rand() * 68);
      ctx.fillStyle = `rgba(${v},${v},${v + 2},0.25)`;
      ctx.fillRect(rand() * size, rand() * size, 1.5, 1.5);
    }
  } else if (kind === 'siding') {
    // Realistic horizontal clapboard residential house siding with shadow reveals
    ctx.fillStyle = '#ece6da';
    ctx.fillRect(0, 0, size, size);
    const boards = 14;
    const bh = size / boards;
    for (let r = 0; r < boards; r++) {
      const y = r * bh;
      const g = ctx.createLinearGradient(0, y, 0, y + bh);
      g.addColorStop(0, '#f4efe6');
      g.addColorStop(0.84, '#dfd7c8');
      g.addColorStop(1, '#9f9687');
      ctx.fillStyle = g;
      ctx.fillRect(0, y, size, bh);
      ctx.fillStyle = 'rgba(42,36,28,0.28)';
      ctx.fillRect(0, y + bh - 1.6, size, 1.6);
    }
    // Subtle wood-paint grain
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(90,78,64,0.06)';
      ctx.fillRect(rand() * size, rand() * size, 16 + rand() * 34, 1.2);
    }
  } else if (kind === 'terrain_detail') {
    // Neutral-luminance organic micro-ground texture (grass blades, soil grain, pebbles) multiplied over biome vertex colors
    ctx.fillStyle = '#dcdcdc';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 450; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 6 + rand() * 20;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const bright = rand() > 0.48;
      g.addColorStop(0, bright ? 'rgba(255,255,255,0.16)' : 'rgba(85,82,76,0.18)');
      g.addColorStop(1, 'rgba(200,200,200,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Crisp organic blades & natural surface granules
    for (let i = 0; i < 3200; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 2 + rand() * 6;
      const ang = rand() * Math.PI * 2;
      const shade = 155 + Math.floor(rand() * 98);
      ctx.strokeStyle = `rgba(${shade},${shade + 4},${shade - 4},0.34)`;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    // Tiny scattered natural pebbles
    for (let i = 0; i < 180; i++) {
      const shade = 135 + Math.floor(rand() * 90);
      ctx.fillStyle = `rgba(${shade},${shade},${shade - 6},0.28)`;
      ctx.beginPath();
      ctx.ellipse(rand() * size, rand() * size, 1.5 + rand() * 2.5, 1 + rand() * 1.8, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'foliage') {
    // Rich layered organic oak/maple leaf clusters with sunlit highlights & deep canopy shadow gaps
    ctx.fillStyle = '#244b1e';
    ctx.fillRect(0, 0, size, size);
    const leafColors = ['#1e4219', '#2b5e22', '#3a7a2c', '#4c8e35', '#5da33e', '#26511e'];
    for (let i = 0; i < 680; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rx = 5 + rand() * 9;
      const ry = 3 + rand() * 5.5;
      const ang = rand() * Math.PI;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.fillStyle = leafColors[Math.floor(rand() * leafColors.length)];
      ctx.globalAlpha = 0.72 + rand() * 0.28;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,32,12,0.38)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  } else if (kind === 'pine_needles') {
    // Realistic overlapping evergreen spruce/pine bough needles
    ctx.fillStyle = '#18361f';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1900; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const ang = -Math.PI * 0.5 + (rand() - 0.5) * 1.1;
      const len = 6 + rand() * 11;
      const pick = rand();
      ctx.strokeStyle = pick < 0.35 ? '#122b18' : pick < 0.75 ? '#244f2c' : '#3a7241';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a realistic outdoor equirectangular sky + sunlight + ground bounce map for PBR reflections (scene.environment).
 */
export function createSkyEnvTexture() {
  const key = 'sky_env_ibl';
  if (textureCache.has(key)) return textureCache.get(key);

  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  // Zenith -> Sky -> Bright Horizon -> Ground Bounce
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#1e5fb8');
  grad.addColorStop(0.28, '#4e9be6');
  grad.addColorStop(0.47, '#d8effc');
  grad.addColorStop(0.50, '#eef7fb');
  grad.addColorStop(0.54, '#7a8a68');
  grad.addColorStop(0.76, '#4c5b3e');
  grad.addColorStop(1.0, '#2a3322');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft sunlit cloud bands for realistic reflections on water, glass & animal eyes
  const rand = seededRandom(777);
  for (let i = 0; i < 42; i++) {
    const cx = rand() * w;
    const cy = h * (0.14 + rand() * 0.31);
    const rx = 24 + rand() * 58;
    const ry = 6 + rand() * 14;
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    cg.addColorStop(0, 'rgba(255,255,252,0.52)');
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Intense solar reflection disc for realistic water & eye specular highlights
  const sunX = w * 0.34;
  const sunY = h * 0.25;
  const sunG = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 54);
  sunG.addColorStop(0.0, 'rgba(255,252,235,1.0)');
  sunG.addColorStop(0.18, 'rgba(255,244,205,0.92)');
  sunG.addColorStop(0.52, 'rgba(255,226,170,0.34)');
  sunG.addColorStop(1.0, 'rgba(255,210,145,0)');
  ctx.fillStyle = sunG;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 54, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  textureCache.set(key, tex);
  return tex;
}
