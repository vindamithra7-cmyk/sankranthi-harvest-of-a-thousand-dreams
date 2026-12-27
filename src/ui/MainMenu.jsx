import React from 'react';
import { Play, RotateCcw, BookOpen, Settings, Sparkles } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { hasSavedGame } from '../systems/saveSystem';

export function MainMenu() {
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const canContinue = hasSavedGame();

  return (
    <div className="main-menu-overlay">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="menu-eyebrow">
          <Sparkles size={14} /> Chintalapalle Village • Andhra Pradesh
        </div>
        <button className="btn-secondary" onClick={() => setActiveModal('settings')}>
          <Settings size={16} /> Settings
        </button>
      </div>

      <div className="menu-title-block">
        <h1 className="menu-title">Sankranthi</h1>
        <div className="menu-subtitle">The Harvest of a Thousand Dreams</div>
        <p className="menu-tagline">
          Grow a farm. Bring a village to life. Celebrate together.
        </p>

        <div className="menu-actions">
          <button className="btn-primary" style={{ padding: '14px 26px', fontSize: '1.02rem' }} onClick={startNewGame}>
            <Play size={18} /> Start New Game
          </button>
          {canContinue && (
            <button className="btn-green" style={{ padding: '14px 24px', fontSize: '1rem' }} onClick={continueGame}>
              <RotateCcw size={18} /> Continue Game
            </button>
          )}
          <button className="btn-secondary" style={{ padding: '13px 20px' }} onClick={() => setActiveModal('howto')}>
            <BookOpen size={17} /> How to Play
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, color: 'rgba(255,248,230,0.88)', fontSize: '0.82rem', fontWeight: 600 }}>
        <span>“Ee bhoomi ki malli jeevam poyyi... ee Sankranthi mana oorantha kalisi jarupukundham.”</span>
        <span>3D Village Life Simulation • Round 2 Edition</span>
      </div>
    </div>
  );
}
