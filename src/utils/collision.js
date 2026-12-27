import { COLLIDERS, WORLD_BOUNDS } from '../data/village';

export function resolvePlayerPosition(nextX, nextZ, radius = 0.65) {
  let x = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, nextX));
  let z = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, nextZ));

  for (let i = 0; i < COLLIDERS.length; i++) {
    const b = COLLIDERS[i];
    const closestX = Math.max(b.minX, Math.min(x, b.maxX));
    const closestZ = Math.max(b.minZ, Math.min(z, b.maxZ));
    const dx = x - closestX;
    const dz = z - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq < radius * radius) {
      if (distSq > 1e-6) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        x += (dx / dist) * push;
        z += (dz / dist) * push;
      } else {
        // Inside box: push out along nearest edge
        const left = Math.abs(x - b.minX);
        const right = Math.abs(b.maxX - x);
        const top = Math.abs(z - b.minZ);
        const bottom = Math.abs(b.maxZ - z);
        const m = Math.min(left, right, top, bottom);
        if (m === left) x = b.minX - radius;
        else if (m === right) x = b.maxX + radius;
        else if (m === top) z = b.minZ - radius;
        else z = b.maxZ + radius;
      }
    }
  }

  return { x, z };
}

export function dist2D(ax, az, bx, bz) {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.sqrt(dx * dx + dz * dz);
}
