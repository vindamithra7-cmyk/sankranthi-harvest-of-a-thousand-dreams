import React from 'react';
import { Sparkles, RotateCcw, Play } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { computeVillageIndicators, getCelebrationEnding } from '../systems/livingVillage';

export function VictoryEnding() {
  const plots = useGameStore((s) => s.plots);
  const ownedUpgrades = useGameStore((s) => s.ownedUpgrades);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const decorations = useGameStore((s) => s.decorations);
  const hearts = useGameStore((s) => s.hearts);
  const completedQuests = useGameStore((s) => s.completedQuests);
  const stats = useGameStore((s) => s.stats);
  const setScreen = useGameStore((s) => s.setScreen);
  const startNewGame = useGameStore((s) => s.startNewGame);

  const indicators = computeVillageIndicators({
    plots,
    ownedUpgrades,
    festivalPoints,
    decorations,
    hearts,
    completedQuests,
    stats,
  });
  const ending = getCelebrationEnding(indicators);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 75,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: 24,
        background: 'linear-gradient(180deg, rgba(25,14,4,0.08) 0%, rgba(25,14,4,0.58) 100%)',
      }}
    >
      <div className="modal-card" style={{ maxWidth: 680 }}>
        <div className="modal-header">
          <h2>
            <Sparkles size={20} /> {ending.emoji} {ending.tier}
          </h2>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', color: '#9a3412', fontSize: '1.25rem' }}>
            {ending.subtitle}
          </h3>
          <p style={{ lineHeight: 1.55, color: '#3b2414' }}>{ending.message}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            <div className="item-card highlight" style={{ alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>🌾 Prosperity</span>
              <strong style={{ fontSize: '1.45rem', color: '#166534' }}>{indicators.prosperity}%</strong>
            </div>
            <div className="item-card highlight" style={{ alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>🪔 Tradition</span>
              <strong style={{ fontSize: '1.45rem', color: '#c2410c' }}>{indicators.tradition}%</strong>
            </div>
            <div className="item-card highlight" style={{ alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>🤝 Togetherness</span>
              <strong style={{ fontSize: '1.45rem', color: '#be123c' }}>{indicators.togetherness}%</strong>
            </div>
          </div>

          <div style={{ fontSize: '0.82rem', color: '#6c513a', textAlign: 'center' }}>
            Harvests: <b>{stats.totalHarvested}</b> • Coins Earned: <b>{stats.totalEarned}</b> • Muggulu: <b>{stats.mugguCompleted}</b> • Kites: <b>{stats.kitePlayed}</b> • Pongal Pots: <b>{stats.pongalCooked}</b>
          </div>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center' }}>
          <button className="btn-green" onClick={() => setScreen('playing')}>
            <Play size={16} /> Keep Exploring Village
          </button>
          <button className="btn-primary" onClick={startNewGame}>
            <RotateCcw size={16} /> Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
