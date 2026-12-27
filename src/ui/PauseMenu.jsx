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
          <h2>⏸️ Paused</h2>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn-primary" onClick={() => setScreen('playing')}>
            <Play size={17} /> Resume Village
          </button>
          <button className="btn-green" onClick={() => saveGame(false)}>
            <Save size={17} /> Save Progress
          </button>
          <button className="btn-secondary" onClick={() => { setScreen('playing'); setActiveModal('map'); }}>
            <Map size={17} /> Open Village Map
          </button>
          <button className="btn-secondary" onClick={() => { setScreen('playing'); setPhotoMode(true); }}>
            <Camera size={17} /> Photo Mode
          </button>
          <button className="btn-secondary" onClick={() => { setScreen('playing'); setActiveModal('settings'); }}>
            <Settings size={17} /> Settings
          </button>
          <button className="btn-secondary" onClick={() => { saveGame(true); setScreen('menu'); }}>
            <Home size={17} /> Main Menu
          </button>
        </div>
      </div>
    </div>
  );
}
