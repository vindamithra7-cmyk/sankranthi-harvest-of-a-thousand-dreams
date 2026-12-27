import React from 'react';
import { X, Volume2, VolumeX, Save, RotateCcw } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function SettingsModal() {
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const saveGame = useGameStore((s) => s.saveGame);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const screen = useGameStore((s) => s.screen);

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>⚙️ Settings</h2>
          <button className="btn-icon" aria-label="Close" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="setting-row">
            <div>
              <strong>Audio Mute</strong>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Music, birdsong & farming SFX</div>
            </div>
            <button
              className={settings.muted ? 'btn-secondary' : 'btn-green'}
              onClick={() => updateSettings({ muted: !settings.muted })}
            >
              {settings.muted ? <><VolumeX size={16} /> Muted</> : <><Volume2 size={16} /> Sound On</>}
            </button>
          </div>

          <label className="setting-slider-card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Music Volume</span>
              <span className="badge badge-gold">{Math.round(settings.musicVol * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.musicVol}
              onChange={(e) => updateSettings({ musicVol: parseFloat(e.target.value) })}
            />
          </label>

          <label className="setting-slider-card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>SFX Volume</span>
              <span className="badge badge-sky">{Math.round(settings.sfxVol * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.sfxVol}
              onChange={(e) => updateSettings({ sfxVol: parseFloat(e.target.value) })}
            />
          </label>

          <label className="setting-slider-card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Camera Sensitivity</span>
              <span className="badge badge-amber">{settings.cameraSensitivity.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="2.0"
              step="0.1"
              value={settings.cameraSensitivity}
              onChange={(e) => updateSettings({ cameraSensitivity: parseFloat(e.target.value) })}
            />
          </label>

          <div className="setting-row">
            <div>
              <strong>Dynamic Shadows</strong>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Toggle for smoother FPS on older laptops</div>
            </div>
            <button
              className={settings.shadows ? 'btn-teal' : 'btn-secondary'}
              onClick={() => updateSettings({ shadows: !settings.shadows })}
            >
              {settings.shadows ? 'Enabled' : 'Performance'}
            </button>
          </div>

          {screen !== 'menu' && (
            <div style={{ display: 'flex', gap: 10, paddingTop: 10, borderTop: '1.5px solid rgba(139,90,43,0.16)', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ flex: 1 }} onClick={() => saveGame(false)}>
                <Save size={16} /> Save Now
              </button>
              <button
                className="btn-danger"
                onClick={() => {
                  startNewGame();
                  setActiveModal(null);
                }}
              >
                <RotateCcw size={16} /> Reset Game
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
