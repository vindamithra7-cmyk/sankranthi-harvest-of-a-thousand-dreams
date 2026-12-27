import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { GANGIREDDU_BEATS } from '../data/minigames';
import { soundEngine } from '../audio/soundEngine';

export function GangiredduParade() {
  const [phase, setPhase] = useState('decorate'); // decorate | rhythm | done
  const [decor, setDecor] = useState([]);
  const [sequence] = useState(['dappu', 'ghungroo', 'dappu', 'nadaswaram', 'dappu', 'ghungroo']);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const completeMiniActivity = useGameStore((s) => s.completeMiniActivity);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const decorItems = [
    { id: 'silk', label: 'Red & Gold Silk Jhul', emoji: '🧣' },
    { id: 'bells', label: 'Brass Ankle Bells', emoji: '🔔' },
    { id: 'horns', label: 'Painted Horn Ribbons', emoji: '🎀' },
    { id: 'garland', label: 'Marigold Garland', emoji: '🌼' },
  ];

  const hitBeat = (beatId) => {
    if (phase !== 'rhythm') return;
    if (beatId === 'dappu') soundEngine.playDappu();
    else if (beatId === 'ghungroo') soundEngine.playBell();
    else soundEngine.playFluteNote(440, 0.25);

    const expected = sequence[step];
    if (beatId === expected) {
      setScore((s) => s + 20);
    } else {
      setScore((s) => s + 6);
    }
    const next = step + 1;
    if (next >= sequence.length) {
      setPhase('done');
      completeMiniActivity('gangiredduDone', '🐂 Gangireddu Parade', 32, 14);
    } else {
      setStep(next);
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (phase !== 'rhythm') return;
      const k = e.key.toLowerCase();
      if (k === 'a') hitBeat('dappu');
      if (k === 's') hitBeat('ghungroo');
      if (k === 'd') hitBeat('nadaswaram');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🐂 Gangireddu Parade & Rhythm</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {phase === 'decorate' && (
            <>
              <p style={{ fontSize: '0.85rem', color: '#6c513a' }}>
                Step 1: Dress up Dudu Basavanna with traditional ornaments before the parade begins!
              </p>
              <div className="card-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                {decorItems.map((it) => {
                  const ok = decor.includes(it.id);
                  return (
                    <button
                      key={it.id}
                      className={`item-card ${ok ? 'highlight' : ''}`}
                      onClick={() => {
                        soundEngine.playBell();
                        if (!ok) setDecor([...decor, it.id]);
                      }}
                    >
                      <span style={{ fontSize: '1.6rem' }}>{it.emoji}</span>
                      <strong style={{ fontSize: '0.82rem' }}>{it.label}</strong>
                    </button>
                  );
                })}
              </div>
              <button
                className="btn-primary"
                disabled={decor.length < 3}
                onClick={() => setPhase('rhythm')}
              >
                Start Dappu Rhythm! ({decor.length}/4 ready)
              </button>
            </>
          )}

          {phase === 'rhythm' && (
            <>
              <div className="item-card highlight" style={{ textAlign: 'center' }}>
                <strong>Beat {step + 1} of {sequence.length}</strong>
                <div style={{ fontSize: '1.8rem', marginTop: 6 }}>
                  Tap: {GANGIREDDU_BEATS.find((b) => b.id === sequence[step])?.emoji}{' '}
                  {GANGIREDDU_BEATS.find((b) => b.id === sequence[step])?.label}
                </div>
                <span style={{ fontSize: '0.78rem', color: '#6c513a' }}>Press A / S / D or tap buttons below!</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {GANGIREDDU_BEATS.map((b) => (
                  <button
                    key={b.id}
                    className="btn-primary"
                    style={{ background: b.color, flexDirection: 'column', padding: '14px 10px', borderRadius: 16 }}
                    onClick={() => hitBeat(b.id)}
                  >
                    <span style={{ fontSize: '1.6rem' }}>{b.emoji}</span>
                    <span>{b.label} ({b.key})</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === 'done' && (
            <div className="item-card highlight" style={{ textAlign: 'center' }}>
              <h3>🎉 Crowd Cheering!</h3>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ea580c' }}>Rhythm Score: {score}</div>
              <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                Dudu Basavanna now parades joyfully around the Festival Mandapam in 3D!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
