import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { soundEngine } from '../audio/soundEngine';

export function RoosterParade() {
  const [crown, setCrown] = useState('Marigold Crown');
  const [ribbon, setRibbon] = useState('Crimson Silk Bow');
  const [stance, setStance] = useState('Royal Strut');
  const [shown, setShown] = useState(false);

  const completeMiniActivity = useGameStore((s) => s.completeMiniActivity);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const launchShow = () => {
    soundEngine.playBell();
    setShown(true);
    completeMiniActivity('roosterDone', '🐓 Rooster Star Parade', 26, 12);
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🐓 Rooster Star Parade (Showmanship)</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="item-card highlight" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div style={{ fontSize: '3.6rem' }}>🐓✨</div>
            <strong>Friendly, Harmless Village Fashion Parade!</strong>
            <span style={{ fontSize: '0.8rem', color: '#6c513a' }}>
              Style your proud star rooster — judged purely on color, grace & joy. Zero fighting!
            </span>
          </div>

          <label style={{ fontWeight: 700, fontSize: '0.84rem' }}>
            Headpiece:
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {['Marigold Crown', 'Jasmine Band', 'Golden Crest'].map((c) => (
                <button key={c} className={`tab-btn ${crown === c ? 'active' : ''}`} onClick={() => setCrown(c)}>{c}</button>
              ))}
            </div>
          </label>

          <label style={{ fontWeight: 700, fontSize: '0.84rem' }}>
            Neck Ribbon:
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {['Crimson Silk Bow', 'Peacock Teal Scarf', 'Turmeric Tassel'].map((r) => (
                <button key={r} className={`tab-btn ${ribbon === r ? 'active' : ''}`} onClick={() => setRibbon(r)}>{r}</button>
              ))}
            </div>
          </label>

          <label style={{ fontWeight: 700, fontSize: '0.84rem' }}>
            Parade Pose:
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {['Royal Strut', 'Joyful Crow', 'Tail Fan Spin'].map((s) => (
                <button key={s} className={`tab-btn ${stance === s ? 'active' : ''}`} onClick={() => setStance(s)}>{s}</button>
              ))}
            </div>
          </label>

          {shown ? (
            <div className="item-card highlight" style={{ textAlign: 'center' }}>
              <h3>🏆 Crowd Favorite Star!</h3>
              <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                Wearing <b>{crown}</b> + <b>{ribbon}</b> with a dazzling <b>{stance}</b>! Villagers applaud joyfully.
              </p>
            </div>
          ) : (
            <button className="btn-primary" onClick={launchShow}>
              Walk the Festival Stage!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
