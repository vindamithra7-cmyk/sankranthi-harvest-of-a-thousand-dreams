import React from 'react';
import { X, Navigation } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { MAP_LANDMARKS } from '../data/village';

export function MapModal() {
  const playerPos = useGameStore((s) => s.playerPos);
  const teleportTo = useGameStore((s) => s.teleportTo);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const toPct = (val) => Math.max(5, Math.min(95, ((val + 44) / 88) * 100));

  const safeTeleport = (lm) => {
    const offsets = {
      river: [0, -27.5],
      grandpa: [-14, 28.2],
      bhogi: [10, -3.5],
      kitchen: [20, 27.2],
      temple: [26, -15.5],
    };
    const [tx, tz] = offsets[lm.id] || [lm.x, lm.z];
    teleportTo(tx, tz, lm.label);
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🗺️ Chintalapalle Village Map</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1fr) 260px', gap: 16 }}>
          <div
            style={{
              position: 'relative',
              aspectRatio: '1 / 1',
              width: '100%',
              maxWidth: 480,
              borderRadius: 18,
              background: '#5e9e4c',
              overflow: 'hidden',
              border: '3px solid #d4ab78',
              boxShadow: 'inset 0 0 30px rgba(0,0,0,0.18)',
            }}
          >
            {/* River */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: `${toPct(-38.5)}%`, height: '10%', background: '#38bdf8' }} />
            {/* Roads */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: `${toPct(4) - 2.5}%`, height: '5.5%', background: '#d4ab78' }} />
            <div style={{ position: 'absolute', top: '6%', bottom: '8%', left: `${toPct(0) - 2.5}%`, width: '5.5%', background: '#d4ab78' }} />
            {/* Bridge */}
            <div style={{ position: 'absolute', top: `${toPct(-39)}%`, left: `${toPct(0) - 4}%`, width: '8%', height: '11%', background: '#9c6639' }} />

            {MAP_LANDMARKS.map((lm) => (
              <button
                key={lm.id}
                onClick={() => safeTeleport(lm)}
                style={{
                  position: 'absolute',
                  left: `${toPct(lm.x)}%`,
                  top: `${toPct(lm.z)}%`,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 2,
                }}
                title={`Walk to ${lm.label}`}
              >
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: lm.color,
                    border: '2px solid #fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                  }}
                >
                  {lm.emoji}
                </span>
                <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#fff', textShadow: '0 1px 4px #000', whiteSpace: 'nowrap' }}>
                  {lm.label}
                </span>
              </button>
            ))}

            {/* Player marker */}
            <div
              style={{
                position: 'absolute',
                left: `${toPct(playerPos.x)}%`,
                top: `${toPct(playerPos.z)}%`,
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: '#fff',
                border: '3px solid #ea580c',
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 0 12px rgba(255,255,255,0.9)',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: '0.92rem' }}>Quick Walk Locations</strong>
            <p style={{ fontSize: '0.78rem', color: '#6c513a' }}>
              Explore on foot anytime, or click a landmark to stroll straight there!
            </p>
            {MAP_LANDMARKS.map((lm) => (
              <button
                key={lm.id}
                className="btn-secondary"
                style={{ justifyContent: 'space-between', padding: '7px 12px', fontSize: '0.82rem' }}
                onClick={() => safeTeleport(lm)}
              >
                <span>{lm.emoji} {lm.label}</span>
                <Navigation size={13} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
