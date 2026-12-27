import * as THREE from 'three';

const cache = {};

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, rx = 1, ry = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// 1. Natural South Indian meadow grass (diffuse + bump)
export function getGrassTextures() {
  if (cache.grassSet) return cache.grassSet;
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const b = makeCanvas(256, 256);
  const bctx = b.getContext('2d');

  ctx.fillStyle = '#4e7834';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);

  // Soft soil/sunlit grass patches
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 10 + Math.random() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const pick = Math.random();
    if (pick < 0.4) {
      g.addColorStop(0, 'rgba(104, 146, 56, 0.34)');
      g.addColorStop(1, 'rgba(104, 146, 56, 0)');
    } else if (pick < 0.78) {
      g.addColorStop(0, 'rgba(56, 98, 36, 0.3)');
      g.addColorStop(1, 'rgba(56, 98, 36, 0)');
    } else {
      g.addColorStop(0, 'rgba(138, 128, 62, 0.22)');
      g.addColorStop(1, 'rgba(138, 128, 62, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine blade strokes
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const h = 4 + Math.random() * 7;
    const lean = (Math.random() - 0.5) * 4;
    ctx.strokeStyle = Math.random() > 0.45 ? 'rgba(116, 158, 64, 0.45)' : 'rgba(48, 84, 30, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + lean, y - h);
    ctx.stroke();

    if (i < 1600) {
      const shade = Math.random() > 0.5 ? '#b4b4b4' : '#565656';
      bctx.fillStyle = shade;
      bctx.fillRect((x / 2) | 0, (y / 2) | 0, 2, 3);
    }
  }

  cache.grassSet = {
    map: finalizeTexture(c, 18, 18, true),
    bumpMap: finalizeTexture(b, 18, 18, false),
  };
  return cache.grassSet;
}

export function getGrassTexture() {
  return getGrassTextures().map;
}

// 2. Realistic Andhra red-ochre compacted village road
export function getRoadTextures() {
  if (cache.roadSet) return cache.roadSet;
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const b = makeCanvas(256, 128);
  const bctx = b.getContext('2d');

  // Red-brown compacted earth gradient from soft grassy/dusty edge to worn center
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#8f724d');
  grad.addColorStop(0.16, '#b0865c');
  grad.addColorStop(0.5, '#ba9066');
  grad.addColorStop(0.84, '#ac8158');
  grad.addColorStop(1, '#8a6c48');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle bullock-cart wheel ruts
  ctx.fillStyle = 'rgba(110, 74, 42, 0.22)';
  ctx.fillRect(0, 72, 512, 20);
  ctx.fillRect(0, 164, 512, 20);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 128);

  // Gravel, pebbles, and dust patches
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const r = 0.8 + Math.random() * 2.8;
    ctx.fillStyle =
      Math.random() > 0.55
        ? 'rgba(218, 186, 146, 0.26)'
        : Math.random() > 0.5
        ? 'rgba(118, 78, 44, 0.28)'
        : 'rgba(162, 108, 68, 0.2)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    if (i < 1200) {
      bctx.fillStyle = Math.random() > 0.5 ? '#a8a8a8' : '#585858';
      bctx.fillRect(x / 2, y / 2, 2, 2);
    }
  }

  cache.roadSet = {
    map: finalizeTexture(c, 10, 1, true),
    bumpMap: finalizeTexture(b, 10, 1, false),
  };
  return cache.roadSet;
}

export function getRoadTexture() {
  return getRoadTextures().map;
}

// 3. Weathered Mangalore terracotta roof tiles (diffuse + bump)
export function getRoofTileTextures(color = '#9d3e24') {
  const key = `roofset_${color}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const b = makeCanvas(256, 256);
  const bctx = b.getContext('2d');

  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, 256, 256);

  const rowH = 32;
  const colW = 24;
  for (let y = 0; y < 256; y += rowH) {
    for (let x = -colW; x < 256 + colW; x += colW) {
      const jitter = (Math.random() - 0.5) * 18;
      // Tile body with warm highlight & shadowed overlap
      const tg = ctx.createLinearGradient(x, y, x + colW, y);
      tg.addColorStop(0, `rgba(25, 8, 4, 0.28)`);
      tg.addColorStop(0.32, `rgba(255, 200, 155, ${0.14 + (jitter + 10) * 0.004})`);
      tg.addColorStop(0.65, `rgba(0, 0, 0, 0.04)`);
      tg.addColorStop(1, `rgba(25, 8, 4, 0.34)`);
      ctx.fillStyle = tg;
      ctx.fillRect(x, y, colW, rowH - 2);

      // Horizontal lip shadow
      ctx.fillStyle = 'rgba(20, 6, 2, 0.42)';
      ctx.fillRect(x, y + rowH - 4, colW, 4);

      // Slight aged moss/weathering fleck
      if (Math.random() < 0.2) {
        ctx.fillStyle = 'rgba(72, 62, 34, 0.18)';
        ctx.fillRect(x + 4, y + 6, 12, 10);
      }

      // Bump ridge
      const bg = bctx.createLinearGradient(x, y, x + colW, y);
      bg.addColorStop(0, '#383838');
      bg.addColorStop(0.45, '#e8e8e8');
      bg.addColorStop(1, '#303030');
      bctx.fillStyle = bg;
      bctx.fillRect(x, y, colW, rowH - 3);
    }
  }

  cache[key] = {
    map: finalizeTexture(c, 3.2, 2.2, true),
    bumpMap: finalizeTexture(b, 3.2, 2.2, false),
  };
  return cache[key];
}

export function getRoofTileTexture(color = '#9d3e24') {
  return getRoofTileTextures(color).map;
}

// 4. Lime-plastered Andhra wall texture
export function getPlasterTexture(baseHex = '#efe4cc') {
  const key = `plaster_${baseHex}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 4 + Math.random() * 18;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,252,240,0.08)' : 'rgba(110,82,50,0.05)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle lower damp weathering
  const g = ctx.createLinearGradient(0, 175, 0, 256);
  g.addColorStop(0, 'rgba(90, 65, 38, 0)');
  g.addColorStop(1, 'rgba(90, 65, 38, 0.16)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 175, 256, 81);

  cache[key] = finalizeTexture(c, 1, 1, true);
  return cache[key];
}

// 5. Natural carved teak wood texture
export function getWoodTexture(baseHex = '#5d381e') {
  const key = `wood_${baseHex}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) {
    const y = Math.random() * 256;
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(30, 14, 4, 0.25)' : 'rgba(165, 118, 72, 0.14)';
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 10, 170, y + (Math.random() - 0.5) * 10, 256, y);
    ctx.stroke();
  }
  cache[key] = finalizeTexture(c, 1, 1, true);
  return cache[key];
}

// 6. Cobblestone / granite flagstone plaza texture
export function getStoneTexture(baseHex = '#c7b89c') {
  const key = `stone_${baseHex}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const b = makeCanvas(256, 256);
  const bctx = b.getContext('2d');

  ctx.fillStyle = '#7e705c';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#383838';
  bctx.fillRect(0, 0, 256, 256);

  const h = 32;
  for (let y = 0; y < 256; y += h) {
    const offset = ((y / h) % 2) * 20;
    for (let x = -20; x < 256 + 20; x += 42) {
      const w = 39;
      ctx.fillStyle = baseHex;
      ctx.fillRect(x + offset + 2, y + 2, w - 3, h - 4);
      const shade = Math.random() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(40,28,16,0.1)';
      ctx.fillStyle = shade;
      ctx.fillRect(x + offset + 2, y + 2, w - 3, h - 4);

      bctx.fillStyle = '#d0d0d0';
      bctx.fillRect(x + offset + 3, y + 3, w - 5, h - 6);
    }
  }

  cache[key] = {
    map: finalizeTexture(c, 5, 5, true),
    bumpMap: finalizeTexture(b, 5, 5, false),
  };
  return cache[key];
}

// 7. Palm bark ringed texture
export function getPalmBarkTexture() {
  if (cache.palmBark) return cache.palmBark;
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6e523a';
  ctx.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 256; y += 12) {
    ctx.fillStyle = 'rgba(40, 26, 14, 0.42)';
    ctx.fillRect(0, y, 128, 3);
    ctx.fillStyle = 'rgba(165, 134, 102, 0.25)';
    ctx.fillRect(0, y + 3, 128, 4);
  }
  cache.palmBark = finalizeTexture(c, 1, 2.6, true);
  return cache.palmBark;
}

// 8. Water ripple bump map
export function getWaterBumpTexture() {
  if (cache.waterBump) return cache.waterBump;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    ctx.strokeStyle = y % 16 === 0 ? 'rgba(220,220,220,0.45)' : 'rgba(60,60,60,0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const yy = y + Math.sin((x / 256) * Math.PI * 4 + y) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  cache.waterBump = finalizeTexture(c, 12, 2, false);
  return cache.waterBump;
}

// 9. Intricate authentic Muggu / Kolam chalk texture
export function getMugguTexture(variant = 0) {
  const key = `muggu_${variant}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  const cx = 128;
  const cy = 128;
  const palettes = [
    ['#faf6ee', '#eab308', '#b91c1c', '#15803d'],
    ['#faf6ee', '#ea580c', '#be185d', '#1d4ed8'],
    ['#fef08a', '#c2410c', '#faf6ee', '#0f766e'],
  ];
  const pal = palettes[variant % palettes.length];

  // Swept cow-dung / red earth base circle
  ctx.fillStyle = 'rgba(92, 58, 34, 0.36)';
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.fill();

  // Delicate outer rice-flour scalloped border
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.strokeStyle = pal[0];
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 98, cy + Math.sin(a) * 98, 12, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Outer flower petals
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? pal[1] : pal[2];
    ctx.beginPath();
    ctx.ellipse(0, -64, 20, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pal[0];
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = pal[0];
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = pal[3];
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 44 : 18;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = pal[0];
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = pal[1];
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache[key] = tex;
  return tex;
}
