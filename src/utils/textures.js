import * as THREE from 'three';

const cache = {};

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function getGrassTexture() {
  if (cache.grass) return cache.grass;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6cab4b';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 3 + Math.random() * 9;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(130, 192, 82, 0.35)' : 'rgba(78, 138, 52, 0.28)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.grass = tex;
  return tex;
}

export function getRoadTexture() {
  if (cache.road) return cache.road;
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfa775';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(182, 135, 86, 0.38)' : 'rgba(232, 200, 152, 0.35)';
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 6, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.road = tex;
  return tex;
}

export function getRoofTileTexture(color = '#b84a2d') {
  const key = `roof_${color}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) {
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, y, 128, 2);
    for (let x = (y % 32 === 0 ? 0 : 12); x < 128; x += 24) {
      ctx.fillStyle = 'rgba(255,220,180,0.12)';
      ctx.beginPath();
      ctx.arc(x + 12, y + 10, 10, Math.PI, 0);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache[key] = tex;
  return tex;
}

export function getMugguTexture(variant = 0) {
  const key = `muggu_${variant}`;
  if (cache[key]) return cache[key];
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  const cx = 128;
  const cy = 128;
  const palettes = [
    ['#ffffff', '#facc15', '#dc2626', '#16a34a'],
    ['#ffffff', '#f97316', '#ec4899', '#2563eb'],
    ['#fef08a', '#ea580c', '#ffffff', '#10b981'],
  ];
  const pal = palettes[variant % palettes.length];

  // Subtle base glow
  ctx.fillStyle = 'rgba(130, 82, 48, 0.32)';
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.fill();

  // Outer flower petals
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? pal[1] : pal[2];
    ctx.beginPath();
    ctx.ellipse(0, -68, 22, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pal[0];
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }

  // Concentric rings
  ctx.strokeStyle = pal[0];
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.stroke();

  // Inner star
  ctx.fillStyle = pal[3];
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 46 : 20;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = pal[0];
  ctx.lineWidth = 3;
  ctx.stroke();

  // Center dot
  ctx.fillStyle = pal[1];
  ctx.beginPath();
  ctx.arc(cx, cy, 12, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache[key] = tex;
  return tex;
}
