import React, { useState } from 'react';
import { Play, RotateCcw, BookOpen, Settings, Sparkles, Award, X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { hasSavedGame } from '../systems/saveSystem';

export function MainMenu() {
  const startNewGame = useGameStore((s) => s.startNewGame);
  const continueGame = useGameStore((s) => s.continueGame);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const canContinue = hasSavedGame();
  const [showCredits, setShowCredits] = useState(false);

  const pennantColors = ['#f4b400', '#ea580c', '#2e8b43', '#0d9488', '#f97316', '#facc15', '#14b8a6', '#e11d48'];

  return (
    <div className="main-menu-overlay">
      {/* Decorative Sankranthi Bunting Garland */}
      <svg
        className="menu-toranam"
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,4 Q300,26 600,4 Q900,26 1200,4"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3"
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const x = i * 50 + 25;
          const sag = i < 12 ? Math.sin((i / 12) * Math.PI) * 11 : Math.sin(((i - 12) / 12) * Math.PI) * 11;
          const y = 6 + sag;
          return (
            <polygon
              key={i}
              points={`${x - 14},${y} ${x + 14},${y} ${x},${y + 20}`}
              fill={pennantColors[i % pennantColors.length]}
              stroke="rgba(255,250,235,0.65)"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      {/* Decorative Floating Festival Motifs (kites, sugarcane, marigold, rangoli) */}
      <div className="menu-decor-kites" aria-hidden="true">
        <span className="floating-motif m1">🪁</span>
        <span className="floating-motif m2">🌼</span>
        <span className="floating-motif m3">🎋</span>
        <span className="floating-motif m4">🌾</span>
        <span className="floating-motif m5">🪔</span>
      </div>

      {/* Top Bar */}
      <div className="menu-topbar">
        <div className="menu-eyebrow">
          <Sparkles size={14} /> Chintalapalle Village • Andhra Pradesh
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn-secondary" onClick={() => setShowCredits(true)}>
            <Award size={16} /> Credits
          </button>
          <button className="btn-secondary" onClick={() => setActiveModal('settings')}>
            <Settings size={16} /> Settings
          </button>
        </div>
      </div>

      {/* Hero Centerpiece */}
      <div className="menu-hero-wrap">
        <div className="menu-title-block">
          <span className="menu-festival-pill">
            🎉 Sankranthi Special • 3D Village Life Simulation
          </span>
          <h1 className="menu-title">Sankranthi</h1>
          <div className="menu-subtitle">The Harvest of a Thousand Dreams</div>
          <p className="menu-tagline">
            Grow a farm. Bring a village to life. Celebrate together.
          </p>

          <div className="menu-actions">
            <button className="btn-primary menu-btn-play" onClick={startNewGame}>
              <Play size={19} /> {canContinue ? 'New Game' : 'Play Now'}
            </button>
            {canContinue && (
              <button className="btn-green menu-btn-play" onClick={continueGame}>
                <RotateCcw size={18} /> Continue Game
              </button>
            )}
            <button className="btn-teal" style={{ padding: '14px 22px', fontSize: '0.96rem' }} onClick={() => setActiveModal('howto')}>
              <BookOpen size={17} /> How to Play
            </button>
          </div>

          <div className="menu-feature-strip">
            <span className="menu-feature-chip">🌾 6 Andhra Crops</span>
            <span className="menu-feature-chip">🎨 Muggu Master</span>
            <span className="menu-feature-chip">🪁 Kite Championship</span>
            <span className="menu-feature-chip">🍯 Pongal Challenge</span>
            <span className="menu-feature-chip">🚴 Cycling Race</span>
          </div>
        </div>
      </div>

      {/* Bottom Quote Ribbon */}
      <div className="menu-footer">
        <span>“Ee bhoomi ki malli jeevam poyyi... ee Sankranthi mana oorantha kalisi jarupukundham.”</span>
        <span style={{ color: '#fde68a', fontWeight: 800 }}>Round 2 Festival Edition</span>
      </div>

      {/* Credits Dialog */}
      {showCredits && (
        <div className="modal-backdrop" onClick={() => setShowCredits(false)}>
          <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2><Award size={20} /> Credits & Story</h2>
              <button className="btn-icon" onClick={() => setShowCredits(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="item-card highlight">
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#7c2d12' }}>
                  Sankranthi: The Harvest of a Thousand Dreams
                </strong>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                  A tribute to the joyful farms, rangoli doorsteps, soaring kites, and warm community spirit of Andhra Pradesh during Makara Sankranthi.
                </p>
              </div>
              <div className="item-card">
                <strong style={{ fontSize: '0.88rem' }}>Built With</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                  <span className="badge badge-gold">React 18</span>
                  <span className="badge badge-sky">Vite</span>
                  <span className="badge badge-green">Three.js & R3F</span>
                  <span className="badge badge-amber">Zustand</span>
                  <span className="badge badge-rose">Web Audio API</span>
                </div>
              </div>
              <div className="item-card">
                <strong style={{ fontSize: '0.88rem' }}>Visuals & Audio</strong>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                  All 3D village models, canvas textures, festival mini-game visuals, and folk flute/dappu audio are procedurally created for this game.
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-primary" onClick={() => setShowCredits(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
