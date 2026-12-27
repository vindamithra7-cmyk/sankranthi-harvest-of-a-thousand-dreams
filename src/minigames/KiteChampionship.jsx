import React, { useEffect, useRef, useState } from 'react';
import { X, Play } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { KITE_MODELS } from '../data/minigames';
import { soundEngine } from '../audio/soundEngine';

export function KiteChampionship() {
  const unlockedKites = useGameStore((s) => s.unlockedKites);
  const selectedKite = useGameStore((s) => s.selectedKite);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const unlockKite = useGameStore((s) => s.unlockKite);
  const completeKite = useGameStore((s) => s.completeKite);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const canvasRef = useRef();
  const [phase, setPhase] = useState('intro'); // intro | playing | done
  const [hud, setHud] = useState({ score: 0, time: 35, tension: 35, wind: 0 });
  const inputRef = useRef({ left: false, right: false, up: false, down: false });

  const activeModel = KITE_MODELS.find((k) => k.id === selectedKite) || KITE_MODELS[0];

  useEffect(() => {
    const onDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') inputRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') inputRef.current.right = true;
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') inputRef.current.up = true;
      if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') inputRef.current.down = true;
    };
    const onUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') inputRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') inputRef.current.right = false;
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') inputRef.current.up = false;
      if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') inputRef.current.down = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 620;
    const H = 360;

    let kx = W * 0.5;
    let ky = H * 0.45;
    let score = 0;
    let timeLeft = 35;
    let wind = 0.6;
    let tension = 38;
    let animId;
    let last = performance.now();

    const tokens = Array.from({ length: 6 }, () => ({
      x: 80 + Math.random() * (W - 160),
      y: 45 + Math.random() * (H - 170),
      r: 13,
      vx: (Math.random() - 0.5) * 45,
    }));

    const hazards = [
      { x: 110, y: 295, w: 72, h: 65, type: 'tree' },
      { x: 300, y: 310, w: 110, h: 50, type: 'roof' },
      { x: 495, y: 288, w: 76, h: 72, type: 'tree' },
    ];

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      timeLeft = Math.max(0, timeLeft - dt);
      wind = Math.sin(now * 0.0009) * 1.4;

      const inp = inputRef.current;
      const spd = 215 * activeModel.speed;
      if (inp.left) kx -= spd * dt;
      if (inp.right) kx += spd * dt;
      if (inp.up) {
        ky -= spd * dt;
        tension += 26 * dt / activeModel.stability;
      } else {
        tension -= 18 * dt;
      }
      if (inp.down) ky += spd * dt;

      // Apply breeze drift
      kx += wind * 48 * dt;
      ky += Math.abs(wind) * 10 * dt;
      kx = Math.max(26, Math.min(W - 26, kx));
      ky = Math.max(28, Math.min(H - 28, ky));
      tension = Math.max(10, Math.min(100, tension + Math.abs(wind) * 6 * dt));

      // Token collisions
      for (const tk of tokens) {
        tk.x += tk.vx * dt;
        if (tk.x < 30 || tk.x > W - 30) tk.vx *= -1;
        if (Math.hypot(kx - tk.x, ky - tk.y) < tk.r + 22) {
          score += 20;
          soundEngine.playCoin();
          tk.x = 60 + Math.random() * (W - 120);
          tk.y = 40 + Math.random() * (H - 180);
        }
      }

      // Tree/roof bump slows score slightly
      for (const h of hazards) {
        if (kx > h.x - 10 && kx < h.x + h.w + 10 && ky > h.y - 12) {
          ky = h.y - 26;
          score = Math.max(0, score - 5);
          soundEngine.playError();
        }
      }

      // Render sky
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#0ea5e9');
      grad.addColorStop(0.68, '#bae6fd');
      grad.addColorStop(1, '#fef3c7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Sun
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(82, 72, 34, 0, Math.PI * 2);
      ctx.fill();

      // Clouds
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.ellipse(260 + Math.sin(now * 0.0002) * 35, 80, 56, 20, 0, 0, Math.PI * 2);
      ctx.ellipse(470 + Math.cos(now * 0.00018) * 30, 110, 48, 17, 0, 0, Math.PI * 2);
      ctx.fill();

      // Village trees & tiled roof silhouettes
      for (const h of hazards) {
        if (h.type === 'tree') {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(h.x + h.w / 2 - 7, h.y + 20, 14, h.h);
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.arc(h.x + h.w / 2, h.y + 18, 32, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#b45309';
          ctx.fillRect(h.x, h.y + 16, h.w, h.h);
          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(h.x - 10, h.y + 18);
          ctx.lineTo(h.x + h.w / 2, h.y - 6);
          ctx.lineTo(h.x + h.w + 10, h.y + 18);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Floating Festival Tokens
      for (const tk of tokens) {
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(tk.x, tk.y, tk.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Kite string from bottom center
      ctx.strokeStyle = tension > 82 ? '#ef4444' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.5, H);
      ctx.quadraticCurveTo((W * 0.5 + kx) / 2, (H + ky) / 2 + 28, kx, ky);
      ctx.stroke();

      // Player Kite diamond
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(wind * 0.18);
      ctx.fillStyle = activeModel.color;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(20, 0);
      ctx.lineTo(0, 22);
      ctx.lineTo(-20, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Accent cross + tail
      ctx.strokeStyle = activeModel.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(0, 20);
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.lineTo(-8, 36);
      ctx.lineTo(8, 36);
      ctx.closePath();
      ctx.fillStyle = activeModel.accent;
      ctx.fill();
      ctx.restore();

      setHud({ score, time: Math.ceil(timeLeft), tension: Math.round(tension), wind });

      if (timeLeft <= 0) {
        completeKite(score);
        setPhase('done');
        return;
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [phase, activeModel, completeKite]);

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🪁 Kite Championship — Balu’s Meadow</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          {/* Kite selection bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {KITE_MODELS.map((k) => {
              const owned = unlockedKites.includes(k.id);
              return (
                <button
                  key={k.id}
                  className={`tab-btn ${selectedKite === k.id ? 'active' : ''}`}
                  onClick={() => unlockKite(k.id)}
                >
                  {k.emoji} {k.name} {!owned && `(${k.costFP}✨)`}
                </button>
              );
            })}
          </div>

          {phase === 'intro' && (
            <div className="item-card highlight" style={{ textAlign: 'center', maxWidth: 460 }}>
              <strong>{activeModel.emoji} {activeModel.name}</strong>
              <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                {activeModel.controlDesc} Use <b>WASD / Arrow keys</b> (or on-screen buttons below) to collect golden festival tokens while dodging trees & roofs!
              </p>
              <span style={{ fontSize: '0.78rem' }}>Festival Points available: <b>{festivalPoints}</b></span>
              <button className="btn-primary" onClick={() => setPhase('playing')}>
                <Play size={16} /> Launch Kite!
              </button>
            </div>
          )}

          {phase === 'playing' && (
            <>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.86rem' }}>
                <span className="badge badge-amber">Score: {hud.score}</span>
                <span className="badge badge-sky">Time: {hud.time}s</span>
                <span className="badge badge-green">Wind: {hud.wind >= 0 ? '→' : '←'} {Math.abs(hud.wind).toFixed(1)}</span>
                <span className={`badge ${hud.tension > 80 ? 'badge-red' : 'badge-amber'}`}>Tension: {hud.tension}%</span>
              </div>
              <canvas
                ref={canvasRef}
                width={620}
                height={360}
                style={{ width: '100%', maxWidth: 620, borderRadius: 16, border: '3px solid #f59e0b' }}
              />
              {/* Touch/Click steering buttons */}
              <div style={{ display: 'flex', gap: 8 }}>
                {[['left', '⬅️'], ['up', '⬆️'], ['down', '⬇️'], ['right', '➡️']].map(([dir, icon]) => (
                  <button
                    key={dir}
                    className="btn-secondary"
                    onPointerDown={() => (inputRef.current[dir] = true)}
                    onPointerUp={() => (inputRef.current[dir] = false)}
                    onPointerLeave={() => (inputRef.current[dir] = false)}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === 'done' && (
            <div className="item-card highlight" style={{ textAlign: 'center', maxWidth: 420 }}>
              <h3>🎉 Championship Complete!</h3>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ea580c' }}>Score: {hud.score}</div>
              <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                What a joyful flight over Chintalapalle! Rewards added to your Village HUD.
              </p>
              <button className="btn-primary" onClick={() => setPhase('playing')}>
                Fly Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
