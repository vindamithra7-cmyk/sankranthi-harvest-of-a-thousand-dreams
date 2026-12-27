import React from 'react';
import { Camera, X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';

export function PhotoModeOverlay() {
  const setPhotoMode = useGameStore((s) => s.setPhotoMode);
  const addToast = useGameStore((s) => s.addToast);

  const capturePhoto = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    try {
      const link = document.createElement('a');
      link.download = `chintalapalle-sankranthi-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      addToast('📸 Snapshot saved!', 'success');
    } catch {
      addToast('Drag camera to frame your view and use browser screenshot.', 'info');
    }
  };

  return (
    <div className="photo-mode-bar">
      <div className="glass-panel" style={{ padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>Drag to rotate • Scroll to zoom</span>
        <button className="btn-primary" onClick={capturePhoto}>
          <Camera size={16} /> Snap Photo
        </button>
        <button className="btn-secondary" onClick={() => setPhotoMode(false)}>
          <X size={16} /> Exit
        </button>
      </div>
    </div>
  );
}
