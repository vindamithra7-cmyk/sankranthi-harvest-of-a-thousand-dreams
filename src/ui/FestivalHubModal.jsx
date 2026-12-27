import React from 'react';
import { X, Play, Sparkles } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

const CARD_THEMES = {
  muggu: {
    bar: 'linear-gradient(90deg, #ec4899, #f4b400)',
    soft: 'linear-gradient(135deg, #fce7f3, #fef3c7)',
    border: 'rgba(236, 72, 153, 0.34)',
    solid: '#db2777',
  },
  kite: {
    bar: 'linear-gradient(90deg, #0d9488, #38bdf8)',
    soft: 'linear-gradient(135deg, #ccfbf1, #e0f2fe)',
    border: 'rgba(13, 148, 136, 0.36)',
    solid: '#0d9488',
  },
  pongal: {
    bar: 'linear-gradient(90deg, #f4b400, #ea580c)',
    soft: 'linear-gradient(135deg, #fef3c7, #ffedd5)',
    border: 'rgba(244, 180, 0, 0.48)',
    solid: '#d97706',
  },
  cycling: {
    bar: 'linear-gradient(90deg, #2e8b43, #14b8a6)',
    soft: 'linear-gradient(135deg, #dcfce7, #ccfbf1)',
    border: 'rgba(46, 139, 67, 0.38)',
    solid: '#2e8b43',
  },
  bhogi: {
    bar: 'linear-gradient(90deg, #ea580c, #ef4444)',
    soft: 'linear-gradient(135deg, #ffedd5, #fee2e2)',
    border: 'rgba(234, 88, 12, 0.36)',
    solid: '#ea580c',
  },
  gangireddu: {
    bar: 'linear-gradient(90deg, #d97706, #c81e3a)',
    soft: 'linear-gradient(135deg, #fef3c7, #ffe4e6)',
    border: 'rgba(200, 30, 58, 0.3)',
    solid: '#c81e3a',
  },
  rooster: {
    bar: 'linear-gradient(90deg, #14b8a6, #f4b400)',
    soft: 'linear-gradient(135deg, #ccfbf1, #fef9c3)',
    border: 'rgba(20, 184, 166, 0.34)',
    solid: '#0f766e',
  },
};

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-sky">✨ {festivalPoints} FP</span>
            <span className="badge badge-rose">❤️ {hearts} Hearts</span>
            <button className="btn-icon" aria-label="Close" onClick={() => setActiveModal(null)}>
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, color: 'var(--ink-soft)', fontSize: '0.85rem', fontWeight: 600 }}>
            <Sparkles size={15} color="#ea580c" />
            <span>Pick a festival activity to earn Festival Points, Village Hearts, and decorate Chintalapalle!</span>
          </div>

          <div className="hub-grid">
            {activities.map((a) => {
              const t = CARD_THEMES[a.id] || CARD_THEMES.pongal;
              return (
                <div
                  key={a.id}
                  className="hub-card"
                  style={{
                    '--accent-bar': t.bar,
                    '--accent-soft': t.soft,
                    '--accent-border': t.border,
                    '--accent-solid': t.solid,
                  }}
                >
                  <div className="hub-card-top">
                    <div className="hub-medallion">{a.emoji}</div>
                    <span className="badge badge-green">{a.badge}</span>
                  </div>
                  <div className="hub-card-title">{a.name}</div>
                  <p className="hub-card-desc">{a.desc}</p>
                  <button className="btn-primary" style={{ width: '100%' }} onClick={() => setActiveModal(a.id)}>
                    <Play size={15} /> Play Now
                  </button>
                </div>
              );
            })}
          </div>

          <div className="hub-finale-banner">
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#542304' }}>
                🛕 Ready for the Grand Sankranthi Finale?
              </strong>
              <div style={{ fontSize: '0.81rem', color: 'var(--ink-soft)', marginTop: 2 }}>
                Launch the ending celebration anytime to see Chintalapalle transformed in full glory!
              </div>
            </div>
            <button className="btn-teal" onClick={triggerGrandCelebration}>
              Celebrate Together!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
