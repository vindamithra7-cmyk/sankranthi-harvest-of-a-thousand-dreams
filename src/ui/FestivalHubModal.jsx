import React from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function FestivalHubModal() {
  const stats = useGameStore((s) => s.stats);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const hearts = useGameStore((s) => s.hearts);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const triggerGrandCelebration = useGameStore((s) => s.triggerGrandCelebration);

  const activities = [
    { id: 'muggu', emoji: '🎨', name: 'Muggu Master', badge: stats.mugguCompleted > 0 ? `Done ×${stats.mugguCompleted}` : 'Main Game', desc: 'Connect dot-grid rangoli patterns, rotate designs, pick colors, place gobbemmalu & free-draw!' },
    { id: 'kite', emoji: '🪁', name: 'Kite Championship', badge: stats.kitePlayed > 0 ? `Played ×${stats.kitePlayed}` : 'Main Game', desc: 'Ride the gusts, manage string tension, dodge treetops, and collect floating festival tokens!' },
    { id: 'pongal', emoji: '🍯', name: 'Pongal Challenge', badge: stats.pongalCooked > 0 ? `Cooked ×${stats.pongalCooked}` : 'Main Game', desc: 'Use your own farm rice & sugarcane, add ingredients in order, manage heat & stop at perfection!' },
    { id: 'cycling', emoji: '🚴', name: 'Village Cycling Challenge', badge: stats.cyclingDone > 0 ? `Rode ×${stats.cyclingDone}` : 'Main Game', desc: 'Steer along sugarcane-lined roads, dodge stones, trees & cows, and collect festival coins!' },
    { id: 'bhogi', emoji: '🔥', name: 'Bhogi Courtyard Ritual', badge: stats.bhogiDone > 0 ? 'Completed' : 'Tradition', desc: 'Prepare the sacred Bhogi courtyard safely and ignite the warm dawn bonfire.' },
    { id: 'gangireddu', emoji: '🐂', name: 'Gangireddu Parade', badge: stats.gangiredduDone > 0 ? 'Completed' : 'Rhythm', desc: 'Decorate Dudu Basavanna with bells & silk, then match the joyful dappu drumbeat!' },
    { id: 'rooster', emoji: '🐓', name: 'Rooster Star Parade', badge: stats.roosterDone > 0 ? 'Completed' : 'Harmless Show', desc: 'Style your champion rooster with flowers & ribbons for a cheerful village fashion parade!' },
  ];

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🎉 Mana Sankranthi Festival Hub</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-amber">✨ {festivalPoints} FP</span>
            <span className="badge badge-rose">❤️ {hearts} Hearts</span>
            <button className="btn-icon" onClick={() => setActiveModal(null)}>
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body">
          <div className="card-grid">
            {activities.map((a) => (
              <div key={a.id} className="item-card highlight">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{a.emoji} {a.name}</strong>
                  <span className="badge badge-green">{a.badge}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#6c513a', flex: 1 }}>{a.desc}</p>
                <button className="btn-primary" onClick={() => setActiveModal(a.id)}>
                  Play Now
                </button>
              </div>
            ))}
          </div>

          <div className="item-card" style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div>
              <strong>🛕 Ready for the Grand Sankranthi Finale?</strong>
              <div style={{ fontSize: '0.8rem', color: '#6c513a' }}>
                Launch the ending celebration anytime to see Chintalapalle transformed in full glory!
              </div>
            </div>
            <button className="btn-green" onClick={triggerGrandCelebration}>
              Celebrate Together!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
