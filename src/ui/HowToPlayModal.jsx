import React from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function HowToPlayModal() {
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const controls = [
    ['WASD / ↑↓←→', 'Move around the village'],
    ['Shift', 'Run faster across roads'],
    ['Drag Mouse', 'Rotate 3D camera'],
    ['Scroll', 'Zoom camera in / out'],
    ['E / Click', 'Interact or use tool'],
    ['1–6', 'Switch farming tools'],
    ['M', 'Village Map & fast travel'],
    ['J / I', 'Quest Journal / Inventory'],
  ];

  const loop = ['Prepare', 'Plant', 'Water', 'Protect', 'Harvest', 'Sell', 'Upgrade', 'Celebrate'];

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📖 How to Play</h2>
          <button className="btn-icon" aria-label="Close" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body howto-grid">
          <div className="item-card">
            <strong style={{ color: '#7c2d12' }}>🎮 Desktop & Mobile Controls</strong>
            <div className="control-list">
              {controls.map(([key, label]) => (
                <div key={key} className="control-chip">
                  <span className="key-cap" style={{ fontSize: '0.68rem', minWidth: 38 }}>{key}</span>
                  <span style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="item-card highlight">
            <strong style={{ color: '#166534' }}>🌾 Core Farming Loop</strong>
            <div className="loop-chips">
              {loop.map((step, i) => (
                <span key={step} className={`badge ${i % 3 === 0 ? 'badge-green' : i % 3 === 1 ? 'badge-gold' : 'badge-sky'}`}>
                  {step}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', lineHeight: 1.5, marginTop: 4 }}>
              Keep soil moist (not dry, not flooded) and inspect any crop showing a red beacon to identify pests and cure them naturally.
            </p>
          </div>

          <div className="item-card">
            <strong style={{ color: '#0f766e' }}>🎉 Living Sankranthi Village</strong>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
              Every harvest, sale, muggu, kite flight, Pongal pot, cycling race, and villager quest visibly transforms Chintalapalle—raising
              <b> Prosperity</b>, <b>Tradition</b>, and <b>Togetherness</b> toward the Grand Sankranthi celebration!
            </p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-primary" onClick={() => setActiveModal(null)}>Got It!</button>
        </div>
      </div>
    </div>
  );
}
