import React, { useState, useMemo } from 'react';
import { X, RotateCw, Trash2, Sparkles } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { MUGGU_COLORS, MUGGU_PATTERNS } from '../data/minigames';
import { soundEngine } from '../audio/soundEngine';

function edgeKey(a, b) {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

export function MugguMaster() {
  const [patternIdx, setPatternIdx] = useState(0);
  const [freeDraw, setFreeDraw] = useState(false);
  const [color, setColor] = useState('#ffffff');
  const [rotation, setRotation] = useState(0);
  const [selectedDot, setSelectedDot] = useState(null);
  const [drawnEdges, setDrawnEdges] = useState({}); // { 'a-b': hex }
  const [gobbemmalu, setGobbemmalu] = useState([12]); // dot indices with marigold gobbemmalu
  const [finished, setFinished] = useState(null);

  const completeMuggu = useGameStore((s) => s.completeMuggu);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const pattern = MUGGU_PATTERNS[patternIdx];
  const grid = pattern.gridSize;
  const targetKeys = useMemo(
    () => new Set(pattern.edges.map(([a, b]) => edgeKey(a, b))),
    [pattern]
  );

  const dotCoords = (idx) => {
    const r = Math.floor(idx / grid);
    const c = idx % grid;
    const pad = 42;
    const span = 276;
    return {
      x: pad + (c / (grid - 1)) * span,
      y: pad + (r / (grid - 1)) * span,
    };
  };

  const matchedCount = useMemo(() => {
    let n = 0;
    for (const k of Object.keys(drawnEdges)) {
      if (targetKeys.has(k)) n += 1;
    }
    return n;
  }, [drawnEdges, targetKeys]);

  const handleDotClick = (idx) => {
    if (finished) return;
    soundEngine.playClick();
    if (selectedDot === null) {
      setSelectedDot(idx);
      return;
    }
    if (selectedDot === idx) {
      // Toggle gobbemma flower ball on center/selected dot!
      setGobbemmalu((prev) =>
        prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx].slice(0, 6)
      );
      setSelectedDot(null);
      return;
    }
    const key = edgeKey(selectedDot, idx);
    setDrawnEdges((prev) => ({ ...prev, [key]: color }));
    setSelectedDot(idx);
  };

  const resetCanvas = () => {
    setDrawnEdges({});
    setSelectedDot(null);
    setFinished(null);
  };

  const submitMuggu = () => {
    const totalDrawn = Object.keys(drawnEdges).length;
    if (totalDrawn < 3) return;
    const accuracy = freeDraw
      ? Math.min(100, 65 + totalDrawn * 3)
      : Math.round((matchedCount / Math.max(1, targetKeys.size)) * 100);
    const score = Math.max(30, accuracy + gobbemmalu.length * 6);
    completeMuggu(pattern.id, score);
    setFinished({ score, accuracy });
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🎨 Muggu Master — Chinni’s Courtyard</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>

        <div className="tab-bar">
          {MUGGU_PATTERNS.map((p, idx) => (
            <button
              key={p.id}
              className={`tab-btn ${!freeDraw && patternIdx === idx ? 'active' : ''}`}
              onClick={() => {
                setFreeDraw(false);
                setPatternIdx(idx);
                setColor(p.defaultColor);
                resetCanvas();
              }}
            >
              {p.name} ({p.difficulty})
            </button>
          ))}
          <button
            className={`tab-btn ${freeDraw ? 'active' : ''}`}
            onClick={() => {
              setFreeDraw(true);
              resetCanvas();
            }}
          >
            ✨ Free-Draw Mode
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center', alignItems: 'center' }}>
          {/* Interactive SVG Dot-Grid Muggu Courtyard */}
          <div
            style={{
              width: 360,
              height: 360,
              borderRadius: 24,
              background: 'radial-gradient(circle, #6a3d24 0%, #4b2a17 100%)',
              border: '4px solid #f59e0b',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="360"
              height="360"
              style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 0.35s ease' }}
            >
              {/* Faint guide pattern */}
              {!freeDraw &&
                pattern.edges.map(([a, b], i) => {
                  const pa = dotCoords(a);
                  const pb = dotCoords(b);
                  const done = Boolean(drawnEdges[edgeKey(a, b)]);
                  return (
                    <line
                      key={`g${i}`}
                      x1={pa.x}
                      y1={pa.y}
                      x2={pb.x}
                      y2={pb.y}
                      stroke={done ? 'transparent' : 'rgba(255,240,200,0.32)'}
                      strokeWidth="5"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                  );
                })}

              {/* Player-drawn chalk lines */}
              {Object.entries(drawnEdges).map(([key, hex]) => {
                const [a, b] = key.split('-').map(Number);
                const pa = dotCoords(a);
                const pb = dotCoords(b);
                return (
                  <line
                    key={key}
                    x1={pa.x}
                    y1={pa.y}
                    x2={pb.x}
                    y2={pb.y}
                    stroke={hex}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Dots + Gobbemmalu */}
              {Array.from({ length: grid * grid }).map((_, idx) => {
                const p = dotCoords(idx);
                const hasG = gobbemmalu.includes(idx);
                const active = selectedDot === idx;
                return (
                  <g key={idx} onClick={() => handleDotClick(idx)} style={{ cursor: 'pointer' }}>
                    <circle cx={p.x} cy={p.y} r="18" fill="transparent" />
                    {hasG ? (
                      <>
                        <circle cx={p.x} cy={p.y} r="12" fill="#f97316" stroke="#facc15" strokeWidth="3" />
                        <circle cx={p.x} cy={p.y} r="5" fill="#dc2626" />
                      </>
                    ) : (
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={active ? 9 : 6}
                        fill={active ? '#facc15' : '#fff8e6'}
                        stroke={active ? '#ea580c' : 'rgba(0,0,0,0.35)'}
                        strokeWidth="2"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Controls side panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 300 }}>
            <div className="item-card">
              <strong>How to Draw:</strong>
              <p style={{ fontSize: '0.8rem', color: '#6c513a' }}>
                Click two dots to connect them with rice flour chalk. Double-click any dot to place a marigold <b>Gobbemma</b>!
              </p>
              {!freeDraw && (
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 4 }}>
                    Pattern Match: {matchedCount}/{targetKeys.size} lines
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill green" style={{ width: `${(matchedCount / Math.max(1, targetKeys.size)) * 100}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div>
              <strong style={{ fontSize: '0.84rem' }}>Select Rangoli Color</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                {MUGGU_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setColor(c.hex)}
                    title={c.label}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: c.hex,
                      border: color === c.hex ? '3px solid #ea580c' : '2px solid rgba(0,0,0,0.2)',
                      boxShadow: color === c.hex ? '0 0 0 2px #fff' : 'none',
                    }}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-secondary" onClick={() => setRotation((r) => (r + 90) % 360)}>
                <RotateCw size={15} /> Rotate
              </button>
              <button className="btn-secondary" onClick={resetCanvas}>
                <Trash2 size={15} /> Clear
              </button>
            </div>

            {finished ? (
              <div className="item-card highlight">
                <strong>🎉 Gorgeous Muggu!</strong>
                <div style={{ fontSize: '0.84rem' }}>
                  Accuracy: <b>{finished.accuracy}%</b> • Score: <b>{finished.score}</b>
                </div>
                <button className="btn-primary" onClick={resetCanvas}>Draw Another</button>
              </div>
            ) : (
              <button
                className="btn-primary"
                disabled={Object.keys(drawnEdges).length < 3}
                onClick={submitMuggu}
              >
                <Sparkles size={16} /> Finish & Share Muggu
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
