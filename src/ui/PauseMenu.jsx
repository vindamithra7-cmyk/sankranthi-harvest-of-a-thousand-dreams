import React from 'react';
import { Play, Save, Settings, Map, Camera, Home } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function PauseMenu() {
  const setScreen = useGameStore((s) => s.setScreen);
  const saveGame = useGameStore((s) => s.saveGame);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setPhotoMode = useGameStore((s) => s.setPhotoMode);

  return (
    <div className="modal-backdrop">
      <div className="modal-card narrow">
        <div className="modal-header">
          <h2>⏸️ Game Paused</h2>
          <span className="badge badge-gold">Chintalapalle</span>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn-primary" style={{ padding: '13px 20px' }} onClick={() => setScreen('playing')}>
            <Play size={17} /> Resume Village
          </button>
          <button className="btn-green" style={{ padding: '12px 20px' }} onClick={() => saveGame(false)}>
            <Save size={17} /> Save Progress
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button className="btn-teal" onClick={() => { setScreen('playing'); setActiveModal('map'); }}>
              <Map size={16} /> Map
            </button>
            <button className="btn-secondary" onClick={() => { setScreen('playing'); setPhotoMode(true); }}>
              <Camera size={16} /> Photo Mode
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button className="btn-secondary" onClick={() => { setScreen('playing'); setActiveModal('settings'); }}>
              <Settings size={16} /> Settings
            </button>
            <button className="btn-secondary" onClick={() => { saveGame(true); setScreen('menu'); }}>
              <Home size={16} /> Main Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
