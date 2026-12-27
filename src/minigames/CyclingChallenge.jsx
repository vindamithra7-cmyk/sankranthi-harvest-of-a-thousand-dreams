import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, Play, RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { soundEngine } from '../audio/soundEngine';

const CANVAS_W = 620;
const CANVAS_H = 400;
const TARGET_DISTANCE = 600; // meters to reach the Sankranthi finish arch
const LANE_OFFSETS = [-1, 0, 1]; // left, center, right

function getRoadBounds(y) {
  // Perspective trapezoid road from horizon (y=118) to bottom (y=CANVAS_H)
  const t = Math.max(0, Math.min(1, (y - 118) / (CANVAS_H - 118)));
  const halfW = 54 + t * 155;
  const cx = CANVAS_W * 0.5;
  return { cx, halfW, left: cx - halfW, right: cx + halfW, scale: 0.34 + t * 0.92 };
}

function getLaneX(lane, y) {
  const { cx, halfW } = getRoadBounds(y);
  return cx + LANE_OFFSETS[lane] * halfW * 0.62;
}

export function CyclingChallenge() {
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const completeMiniActivity = useGameStore((s) => s.completeMiniActivity);
  const festivalPoints = useGameStore((s) => s.festivalPoints);

  const canvasRef = useRef(null);
  const laneRef = useRef(1);
  const visualLaneRef = useRef(1);
  const rewardClaimedRef = useRef(false);

  const [phase, setPhase] = useState('start'); // start | playing | gameover | won
  const [hud, setHud] = useState({ distance: 0, score: 0, coins: 0, speed: 24 });
  const [activeLane, setActiveLane] = useState(1);

  const moveLane = useCallback((delta) => {
    setActiveLane((prev) => {
      const next = Math.max(0, Math.min(2, prev + delta));
      if (next !== prev) {
        laneRef.current = next;
        soundEngine.playClick();
      }
      return next;
    });
  }, []);

  const startRace = useCallback(() => {
    laneRef.current = 1;
    visualLaneRef.current = 1;
    rewardClaimedRef.current = false;
    setActiveLane(1);
    setHud({ distance: 0, score: 0, coins: 0, speed: 24 });
    setPhase('playing');
    soundEngine.playBell();
  }, []);

  // Keyboard controls: Left/Right Arrows (and A/D)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (phase !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        moveLane(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, moveLane]);

  // Draw static scenic village preview on start screen too
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const drawScenery = (scrollOffset, now) => {
      // 1. Warm Sankranthi morning sky
      const sky = ctx.createLinearGradient(0, 0, 0, 128);
      sky.addColorStop(0, '#0ea5e9');
      sky.addColorStop(0.55, '#7dd3fc');
      sky.addColorStop(1, '#fde68a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, CANVAS_W, 128);

      // Sun
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(96, 56, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.3)';
      ctx.beginPath();
      ctx.arc(96, 56, 40, 0, Math.PI * 2);
      ctx.fill();

      // Gentle clouds
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      const c1 = (190 + now * 0.012) % (CANVAS_W + 120) - 60;
      const c2 = (460 + now * 0.008) % (CANVAS_W + 120) - 60;
      ctx.beginPath();
      ctx.ellipse(c1, 46, 44, 14, 0, 0, Math.PI * 2);
      ctx.ellipse(c2, 66, 38, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soaring Sankranthi kites in the background sky
      const drawMiniKite = (kx, ky, color, accent) => {
        ctx.save();
        ctx.translate(kx, ky + Math.sin(now * 0.003 + kx) * 4);
        ctx.rotate(Math.sin(now * 0.002 + kx) * 0.16);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(9, 0);
        ctx.lineTo(0, 10);
        ctx.lineTo(-9, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(0, 9);
        ctx.moveTo(-8, 0);
        ctx.lineTo(8, 0);
        ctx.stroke();
        ctx.restore();
      };
      drawMiniKite(390, 42, '#ea580c', '#fde047');
      drawMiniKite(520, 56, '#db2777', '#4ade80');
      drawMiniKite(250, 34, '#0284c7', '#facc15');

      // Distant village houses & temple silhouette on horizon
      ctx.fillStyle = '#3f7d3a';
      ctx.fillRect(0, 112, CANVAS_W, 18);

      // Temple gopuram silhouette on right horizon
      ctx.fillStyle = '#c2410c';
      ctx.fillRect(468, 86, 34, 30);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(474, 72, 22, 16);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(479, 62, 12, 12);

      // Small tiled house silhouettes on left horizon
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(108, 95, 36, 20);
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(102, 96);
      ctx.lineTo(126, 78);
      ctx.lineTo(150, 96);
      ctx.closePath();
      ctx.fill();

      // 2. Lush green paddy meadow ground
      const ground = ctx.createLinearGradient(0, 118, 0, CANVAS_H);
      ground.addColorStop(0, '#5a9e42');
      ground.addColorStop(1, '#3e7f31');
      ctx.fillStyle = ground;
      ctx.fillRect(0, 118, CANVAS_W, CANVAS_H - 118);

      // 3. Scrolling sugarcane field bands on both sides
      for (let i = 0; i < 12; i++) {
        const p = ((i / 12) + scrollOffset * 0.0045) % 1;
        const y = 122 + p * p * (CANVAS_H - 110);
        const { left, right, scale } = getRoadBounds(y);

        // Sugarcane clusters left & right
        const drawCane = (x, s) => {
          const h = 28 * s;
          ctx.strokeStyle = '#65a30d';
          ctx.lineWidth = Math.max(2, 4 * s);
          ctx.beginPath();
          ctx.moveTo(x - 5 * s, y);
          ctx.lineTo(x - 8 * s, y - h);
          ctx.moveTo(x + 2 * s, y);
          ctx.lineTo(x + 4 * s, y - h * 1.1);
          ctx.stroke();
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.ellipse(x - 6 * s, y - h, 10 * s, 4 * s, -0.4, 0, Math.PI * 2);
          ctx.ellipse(x + 6 * s, y - h * 1.05, 10 * s, 4 * s, 0.4, 0, Math.PI * 2);
          ctx.fill();
        };
        drawCane(left - 24 * scale, scale);
        drawCane(right + 24 * scale, scale);
        if (i % 2 === 0) {
          drawCane(left - 64 * scale, scale * 1.1);
          drawCane(right + 64 * scale, scale * 1.1);
        }

        // Coconut trees further back
        if (i % 3 === 0) {
          const drawTree = (tx, s) => {
            ctx.fillStyle = '#78350f';
            ctx.fillRect(tx - 4 * s, y - 48 * s, 8 * s, 48 * s);
            ctx.fillStyle = '#166534';
            for (let f = 0; f < 5; f++) {
              const ang = (f / 5) * Math.PI * 2 + Math.sin(now * 0.002 + i) * 0.08;
              ctx.beginPath();
              ctx.ellipse(
                tx + Math.cos(ang) * 18 * s,
                y - 48 * s + Math.sin(ang) * 8 * s,
                16 * s,
                5 * s,
                ang * 0.3,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          };
          drawTree(left - 102 * scale, scale * 1.05);
          drawTree(right + 102 * scale, scale * 1.05);
        }
      }

      // 4. Perspective Village Road (warm sandstone/earthen track)
      const topR = getRoadBounds(118);
      const botR = getRoadBounds(CANVAS_H);
      ctx.fillStyle = '#b48758';
      ctx.beginPath();
      ctx.moveTo(topR.left, 118);
      ctx.lineTo(topR.right, 118);
      ctx.lineTo(botR.right, CANVAS_H);
      ctx.lineTo(botR.left, CANVAS_H);
      ctx.closePath();
      ctx.fill();

      // Road festive marigold borders
      ctx.strokeStyle = '#7c4a21';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(topR.left, 118);
      ctx.lineTo(botR.left, CANVAS_H);
      ctx.moveTo(topR.right, 118);
      ctx.lineTo(botR.right, CANVAS_H);
      ctx.stroke();

      // Dashed lane dividers (3 lanes)
      for (let i = 0; i < 10; i++) {
        const p1 = ((i / 10) + scrollOffset * 0.006) % 1;
        const p2 = Math.min(1, p1 + 0.045);
        const y1 = 118 + p1 * p1 * (CANVAS_H - 118);
        const y2 = 118 + p2 * p2 * (CANVAS_H - 118);
        const r1 = getRoadBounds(y1);
        const r2 = getRoadBounds(y2);
        ctx.strokeStyle = 'rgba(255, 245, 210, 0.72)';
        ctx.lineWidth = 2 + p1 * 3.2;
        ctx.beginPath();
        // Left divider
        ctx.moveTo(r1.cx - r1.halfW * 0.31, y1);
        ctx.lineTo(r2.cx - r2.halfW * 0.31, y2);
        // Right divider
        ctx.moveTo(r1.cx + r1.halfW * 0.31, y1);
        ctx.lineTo(r2.cx + r2.halfW * 0.31, y2);
        ctx.stroke();
      }

      // 5. Festive bunting / marigold toranams along road edges
      for (let i = 0; i < 5; i++) {
        const p = ((i / 5) + scrollOffset * 0.0032) % 1;
        const y = 126 + p * p * (CANVAS_H - 126);
        const { left, right, scale } = getRoadBounds(y);
        if (y < 145) continue;
        // Side poles
        ctx.fillStyle = '#92400e';
        ctx.fillRect(left - 6 * scale, y - 54 * scale, 5 * scale, 54 * scale);
        ctx.fillRect(right + 2 * scale, y - 54 * scale, 5 * scale, 54 * scale);
        // Overhead festive garland flags
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(left - 4 * scale, y - 52 * scale);
        ctx.quadraticCurveTo(CANVAS_W * 0.5, y - 34 * scale, right + 4 * scale, y - 52 * scale);
        ctx.stroke();

        const flagColors = ['#ef4444', '#facc15', '#16a34a', '#ec4899', '#0ea5e9'];
        for (let k = 1; k <= 7; k++) {
          const f = k / 8;
          const fx = left + (right - left) * f;
          const fy = y - 52 * scale + Math.sin(f * Math.PI) * 9 * scale;
          ctx.fillStyle = flagColors[(k + i) % flagColors.length];
          ctx.beginPath();
          ctx.moveTo(fx - 5 * scale, fy);
          ctx.lineTo(fx + 5 * scale, fy);
          ctx.lineTo(fx, fy + 10 * scale);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Small chalk muggulu accents near bottom grass
      const mugguP = (scrollOffset * 0.0045) % 1;
      const my = 140 + mugguP * mugguP * (CANVAS_H - 140);
      const mr = getRoadBounds(my);
      if (my > 210) {
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mr.left - 24 * mr.scale, my, 8 * mr.scale, 0, Math.PI * 2);
        ctx.arc(mr.right + 24 * mr.scale, my, 8 * mr.scale, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawRider = (x, y, now, crashed = false) => {
      ctx.save();
      ctx.translate(x, y);
      if (crashed) ctx.rotate(0.45);
      const wobble = crashed ? 0 : Math.sin(now * 0.014) * 2;

      // Ground shadow
      ctx.fillStyle = 'rgba(30, 18, 8, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 14, 24, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rear wheel (seen from behind/3rd-person)
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(-5, -4, 10, 22);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-2, -1, 4, 16);

      // Bicycle mudguard & rear rack
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-10, -10, 20, 7);

      // Handlebars
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-22, -34 + wobble);
      ctx.lineTo(22, -34 + wobble);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-4, -38 + wobble, 8, 6);

      // Pedaling legs (white dhoti)
      const pedal = Math.sin(now * 0.018) * 5;
      ctx.fillStyle = '#fff9ec';
      ctx.fillRect(-11, -10 + pedal, 8, 18);
      ctx.fillRect(3, -10 - pedal, 8, 18);

      // Rider torso (festive saffron kurta)
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.roundRect(-14, -44 + wobble, 28, 34, 8);
      ctx.fill();

      // Fluttering yellow kanduva scarf
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(6, -40 + wobble);
      ctx.lineTo(18 + Math.sin(now * 0.02) * 5, -26 + wobble);
      ctx.lineTo(10 + Math.sin(now * 0.02) * 5, -20 + wobble);
      ctx.lineTo(4, -34 + wobble);
      ctx.closePath();
      ctx.fill();

      // Head & traditional headwrap
      ctx.fillStyle = '#b87644';
      ctx.beginPath();
      ctx.arc(0, -56 + wobble, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(0, -61 + wobble, 12, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-12, -62 + wobble, 24, 4);

      ctx.restore();
    };

    const drawEntity = (ent, now) => {
      const x = getLaneX(ent.lane, ent.y);
      const { scale } = getRoadBounds(ent.y);

      ctx.save();
      ctx.translate(x, ent.y);

      // Contact shadow
      ctx.fillStyle = 'rgba(28, 16, 6, 0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 6 * scale, 18 * scale, 6 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      if (ent.kind === 'coin') {
        const pulse = 1 + Math.sin(now * 0.01 + ent.id) * 0.14;
        const r = 13 * scale * pulse;
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = Math.max(1.5, 3 * scale);
        ctx.beginPath();
        ctx.arc(0, -14 * scale, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400e';
        ctx.font = `bold ${Math.max(8, Math.round(13 * scale))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', 0, -13 * scale);
      } else if (ent.kind === 'stone') {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.ellipse(0, -8 * scale, 20 * scale, 13 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.ellipse(-5 * scale, -12 * scale, 11 * scale, 6 * scale, -0.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (ent.kind === 'tree') {
        // Fallen festive roadside log / sapling barrier
        ctx.fillStyle = '#6b3e1f';
        ctx.fillRect(-5 * scale, -34 * scale, 10 * scale, 38 * scale);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(0, -34 * scale, 20 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(-6 * scale, -38 * scale, 11 * scale, 0, Math.PI * 2);
        ctx.fill();
      } else if (ent.kind === 'cow') {
        // Gentle spotted village cow with marigold garland!
        ctx.fillStyle = '#fff8eb';
        ctx.beginPath();
        ctx.roundRect(-22 * scale, -26 * scale, 44 * scale, 22 * scale, 8 * scale);
        ctx.fill();
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.ellipse(-6 * scale, -18 * scale, 8 * scale, 5 * scale, 0.2, 0, Math.PI * 2);
        ctx.ellipse(10 * scale, -13 * scale, 6 * scale, 4 * scale, -0.3, 0, Math.PI * 2);
        ctx.fill();
        // Legs
        ctx.fillStyle = '#e7d5b8';
        ctx.fillRect(-16 * scale, -6 * scale, 5 * scale, 12 * scale);
        ctx.fillRect(11 * scale, -6 * scale, 5 * scale, 12 * scale);
        // Head + marigold garland
        ctx.fillStyle = '#f5ebe0';
        ctx.beginPath();
        ctx.arc(-20 * scale, -28 * scale, 9 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = Math.max(2, 3.5 * scale);
        ctx.beginPath();
        ctx.arc(-18 * scale, -21 * scale, 7 * scale, 0.2, Math.PI * 0.9);
        ctx.stroke();
      }

      ctx.restore();
    };

    if (phase !== 'playing') {
      drawScenery(0, performance.now());
      drawRider(getLaneX(laneRef.current, CANVAS_H - 46), CANVAS_H - 46, performance.now(), phase === 'gameover');
      return;
    }

    let scroll = 0;
    let distance = 0;
    let score = 0;
    let coinsCollected = 0;
    let spawnTimer = 0.35;
    let coinTimer = 0.65;
    let entityId = 1;
    let entities = [];
    let last = performance.now();
    let animId = 0;

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const speed = 24 + Math.min(18, (distance / TARGET_DISTANCE) * 18); // gentle ramp
      distance += speed * dt * 0.85;
      scroll += speed * dt * 4.2;
      score += dt * 12;

      // Smooth visual lane glide
      visualLaneRef.current += (laneRef.current - visualLaneRef.current) * Math.min(1, dt * 14);

      // Spawn obstacles (always leaving at least 1 lane open!)
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        const obsCount = distance > 220 && Math.random() < 0.35 ? 2 : 1;
        const availableLanes = [0, 1, 2];
        const kinds = ['stone', 'tree', 'cow'];
        for (let i = 0; i < obsCount; i++) {
          const pickIdx = Math.floor(Math.random() * availableLanes.length);
          const lane = availableLanes.splice(pickIdx, 1)[0];
          const kind = kinds[Math.floor(Math.random() * kinds.length)];
          entities.push({ id: entityId++, kind, lane, y: 122, hit: false });
        }
        spawnTimer = Math.max(0.75, 1.38 - (distance / TARGET_DISTANCE) * 0.48);
      }

      // Spawn collectible golden festival coins
      coinTimer -= dt;
      if (coinTimer <= 0) {
        const coinLane = Math.floor(Math.random() * 3);
        const blocked = entities.some((e) => e.kind !== 'coin' && e.lane === coinLane && e.y < 165);
        if (!blocked) {
          entities.push({ id: entityId++, kind: 'coin', lane: coinLane, y: 122, hit: false });
        }
        coinTimer = 0.72 + Math.random() * 0.45;
      }

      // Update entities with perspective speed
      const riderY = CANVAS_H - 46;
      let crashed = false;

      for (const ent of entities) {
        const { scale } = getRoadBounds(ent.y);
        ent.y += (85 + speed * 4.6) * scale * dt;

        // Collision check when near rider band
        if (!ent.hit && Math.abs(ent.y - riderY) < 26 && Math.abs(ent.lane - visualLaneRef.current) < 0.48) {
          ent.hit = true;
          if (ent.kind === 'coin') {
            coinsCollected += 1;
            score += 25;
            soundEngine.playCoin();
          } else {
            crashed = true;
            soundEngine.playError();
          }
        }
      }

      entities = entities.filter((e) => !e.hit && e.y < CANVAS_H + 55);

      // Draw frame
      drawScenery(scroll, now);

      // Sort back-to-front for crisp depth
      entities.sort((a, b) => a.y - b.y);
      for (const ent of entities) {
        drawEntity(ent, now);
      }

      // Finish line banner when approaching target distance
      if (distance > TARGET_DISTANCE - 45) {
        const prog = (distance - (TARGET_DISTANCE - 45)) / 45;
        const fy = 122 + Math.min(1, prog) * (riderY - 115);
        const fr = getRoadBounds(fy);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(fr.left, fy - 42 * fr.scale, fr.halfW * 2, 12 * fr.scale);
        ctx.fillStyle = '#fff8e6';
        ctx.font = `bold ${Math.max(10, Math.round(14 * fr.scale))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('🏁 SANKRANTHI FINISH 🏁', fr.cx, fy - 33 * fr.scale);
      }

      // Rider position from smoothed lane
      const { cx, halfW } = getRoadBounds(riderY);
      const riderX = cx + (visualLaneRef.current - 1) * halfW * 0.62;
      drawRider(riderX, riderY, now, crashed);

      const finalScore = Math.round(score);
      const finalDist = Math.min(TARGET_DISTANCE, Math.round(distance));
      setHud({ distance: finalDist, score: finalScore, coins: coinsCollected, speed: Math.round(speed) });

      if (crashed) {
        if (!rewardClaimedRef.current && finalScore >= 40) {
          rewardClaimedRef.current = true;
          completeMiniActivity(
            'cyclingDone',
            '🚴 Village Cycling Ride',
            Math.max(12, Math.round(coinsCollected * 3 + finalDist * 0.04)),
            Math.max(4, Math.round(finalDist * 0.015))
          );
        }
        setPhase('gameover');
        return;
      }

      if (distance >= TARGET_DISTANCE) {
        if (!rewardClaimedRef.current) {
          rewardClaimedRef.current = true;
          completeMiniActivity(
            'cyclingDone',
            '🏆 Village Cycling Champion',
            Math.max(30, Math.round(coinsCollected * 4 + 28)),
            14
          );
        }
        setPhase('won');
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [phase, completeMiniActivity]);

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🚴 Village Cycling Challenge</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-amber">✨ {festivalPoints} FP</span>
            <button className="btn-icon" onClick={() => setActiveModal(null)}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          {/* Live race stats */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <span className="badge badge-green">📏 {hud.distance} / {TARGET_DISTANCE}m</span>
            <span className="badge badge-amber">🪙 Coins: {hud.coins}</span>
            <span className="badge badge-sky">⭐ Score: {hud.score}</span>
            <span className="badge badge-rose">🚴 {hud.speed} km/h</span>
          </div>

          <div style={{ width: '100%', maxWidth: CANVAS_W }}>
            <div className="progress-track" style={{ height: 10 }}>
              <div
                className="progress-fill green"
                style={{ width: `${Math.min(100, (hud.distance / TARGET_DISTANCE) * 100)}%` }}
              />
            </div>
          </div>

          {/* Canvas arena */}
          <div style={{ position: 'relative', width: '100%', maxWidth: CANVAS_W }}>
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              style={{
                width: '100%',
                display: 'block',
                borderRadius: 16,
                border: '3px solid #f59e0b',
                boxShadow: '0 8px 24px rgba(48, 28, 10, 0.2)',
              }}
            />

            {phase === 'start' && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  padding: 20,
                  textAlign: 'center',
                  background: 'rgba(28, 16, 6, 0.45)',
                  backdropFilter: 'blur(2px)',
                }}
              >
                <div className="item-card highlight" style={{ maxWidth: 380, alignItems: 'center' }}>
                  <div style={{ fontSize: '2.2rem' }}>🚴🌾</div>
                  <strong style={{ fontSize: '1.12rem' }}>Ride Through Chintalapalle!</strong>
                  <p style={{ fontSize: '0.82rem', color: '#6c513a' }}>
                    Steer with <b>Left / Right Arrow keys</b> (or on-screen buttons). Dodge stones, trees, and gentle cows while collecting golden festival coins to reach the {TARGET_DISTANCE}m finish arch!
                  </p>
                  <button className="btn-primary" onClick={startRace}>
                    <Play size={16} /> Start Cycling Race
                  </button>
                </div>
              </div>
            )}

            {(phase === 'gameover' || phase === 'won') && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                  textAlign: 'center',
                  background: 'rgba(28, 16, 6, 0.52)',
                  backdropFilter: 'blur(2px)',
                }}
              >
                <div className="item-card highlight" style={{ maxWidth: 360, alignItems: 'center' }}>
                  <div style={{ fontSize: '2.2rem' }}>{phase === 'won' ? '🏆🎉' : '💥🚴'}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', color: '#9a3412' }}>
                    {phase === 'won' ? 'Finish Line Reached!' : 'Game Over!'}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                    {phase === 'won'
                      ? 'The whole village cheers as you cross the Sankranthi arch!'
                      : 'You bumped into a roadside obstacle — shake it off and ride again!'}
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                    <span className="badge badge-green">📏 {hud.distance}m</span>
                    <span className="badge badge-amber">🪙 {hud.coins} coins</span>
                    <span className="badge badge-sky">⭐ {hud.score} pts</span>
                  </div>
                  <button className="btn-primary" onClick={startRace}>
                    <RotateCcw size={16} /> {phase === 'won' ? 'Race Again' : 'Restart Race'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* On-screen steering buttons */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
            <button
              className="btn-secondary"
              disabled={phase !== 'playing' || activeLane === 0}
              onClick={() => moveLane(-1)}
              style={{ minWidth: 112 }}
            >
              <ArrowLeft size={16} /> Left
            </button>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6c513a' }}>
              Lane: {['Left', 'Center', 'Right'][activeLane]}
            </span>
            <button
              className="btn-secondary"
              disabled={phase !== 'playing' || activeLane === 2}
              onClick={() => moveLane(1)}
              style={{ minWidth: 112 }}
            >
              Right <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
