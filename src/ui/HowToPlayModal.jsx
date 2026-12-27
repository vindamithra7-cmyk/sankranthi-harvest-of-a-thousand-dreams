import React from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function HowToPlayModal() {
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📖 How to Play</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.9rem', lineHeight: 1.5 }}>
          <div>
            <strong>🎮 Desktop & Mobile Controls</strong>
            <ul style={{ marginLeft: 18, marginTop: 6 }}>
              <li><b>WASD / Arrow Keys</b> (or on-screen joystick) — Move around Chintalapalle</li>
              <li><b>Shift</b> — Run faster across the village</li>
              <li><b>Drag Mouse</b> — Rotate camera • <b>Scroll</b> — Zoom in/out</li>
              <li><b>Left Click plot</b> or <b>E</b> — Use selected tool / interact with stalls & villagers</li>
              <li><b>Keys 1–6</b> — Select Plough, Seeds, Water, Compost, Inspect, Harvest</li>
              <li><b>M</b> — Village Map (fast travel!) • <b>J</b> — Quest Journal • <b>I</b> — Inventory</li>
            </ul>
          </div>
          <div>
            <strong>🌾 Core Gameplay Loop</strong>
            <p style={{ marginTop: 4 }}>
              PREPARE → PLANT → WATER → PROTECT → HARVEST → SELL → UPGRADE → CELEBRATE!
              Keep soil moist (not dry, not flooded) and inspect any crop with a red beacon to identify pests and cure them naturally.
            </p>
          </div>
          <div>
            <strong>🎉 Living Sankranthi Village</strong>
            <p style={{ marginTop: 4 }}>
              Every harvest, sale, muggu, kite flight, Pongal pot, and villager quest visibly transforms Chintalapalle—raising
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
