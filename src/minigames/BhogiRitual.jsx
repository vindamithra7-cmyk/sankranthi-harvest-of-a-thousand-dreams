import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { soundEngine } from '../audio/soundEngine';

const STEPS = [
  { id: 'sweep', label: 'Sweep & clear dry twigs safely', emoji: '🧹' },
  { id: 'ring', label: 'Place stone safety ring around pit', emoji: '🪨' },
  { id: 'logs', label: 'Arrange eco-friendly dry wood & husk', emoji: '🪵' },
  { id: 'light', label: 'Light the warm Bhogi dawn flame', emoji: '🔥' },
];

export function BhogiRitual() {
  const [doneSteps, setDoneSteps] = useState([]);
  const [completed, setCompleted] = useState(false);
  const completeMiniActivity = useGameStore((s) => s.completeMiniActivity);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const clickStep = (id) => {
    if (doneSteps.includes(id)) return;
    soundEngine.playPlant();
    const next = [...doneSteps, id];
    setDoneSteps(next);
    if (next.length === STEPS.length) {
      setCompleted(true);
      completeMiniActivity('bhogiDone', '🔥 Bhogi Courtyard Celebration', 28, 12);
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🔥 Bhogi Ceremonial Courtyard</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: '0.86rem', color: '#6c513a' }}>
            Prepare a clean, safe, smoke-gentle Bhogi bonfire using only dry natural wood and husks—no plastics!
          </p>
          {STEPS.map((st) => {
            const ok = doneSteps.includes(st.id);
            return (
              <button
                key={st.id}
                className={`item-card ${ok ? 'highlight' : ''}`}
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
                onClick={() => clickStep(st.id)}
              >
                <span><b>{st.emoji}</b> {st.label}</span>
                <span className={`badge ${ok ? 'badge-green' : 'badge-amber'}`}>{ok ? 'Done!' : 'Tap'}</span>
              </button>
            );
          })}
          {completed && (
            <div className="item-card highlight" style={{ textAlign: 'center' }}>
              <strong>🌅 Warm Bhogi Blessings!</strong>
              <p style={{ fontSize: '0.82rem', color: '#6c513a' }}>
                The courtyard bonfire now glows brightly inside Chintalapalle!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
