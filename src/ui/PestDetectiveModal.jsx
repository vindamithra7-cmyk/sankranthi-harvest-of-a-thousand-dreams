import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { CROPS, PESTS, REMEDIES } from '../data/crops';

export function PestDetectiveModal() {
  const inspectingPlotId = useGameStore((s) => s.inspectingPlotId);
  const plots = useGameStore((s) => s.plots);
  const coins = useGameStore((s) => s.coins);
  const applyPestRemedy = useGameStore((s) => s.applyPestRemedy);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const plot = plots.find((p) => p.id === inspectingPlotId);
  const [guess, setGuess] = useState(null);

  if (!plot || !plot.cropId) return null;
  const crop = CROPS[plot.cropId];
  const pest = plot.pestId ? PESTS[plot.pestId] : null;

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🔍 Crop & Pest Detective</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="item-card highlight">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{crop.emoji} {crop.name} ({Math.round(plot.growth)}% grown)</strong>
              <span className={`badge ${pest ? 'badge-red' : 'badge-green'}`}>
                {pest ? 'Pest Detected' : 'Healthy Crop'}
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#5c4028' }}>
              Health: <b>{Math.round(plot.health)}%</b> • Moisture: <b>{Math.round(plot.moisture)}%</b> • Nutrients: <b>{Math.round(plot.nutrients)}%</b>
            </div>
          </div>

          {pest ? (
            <>
              <div className="item-card">
                <strong>🔎 Visual Leaf Clues:</strong>
                <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>{pest.symptom}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {pest.clues.map((c, i) => (
                    <span key={i} className="badge badge-amber">{c}</span>
                  ))}
                </div>
              </div>

              <div>
                <strong style={{ fontSize: '0.88rem' }}>Step 1: Identify the pest</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                  {Object.values(PESTS).map((p) => (
                    <button
                      key={p.id}
                      className={`tab-btn ${guess === p.id ? 'active' : ''}`}
                      onClick={() => setGuess(p.id)}
                    >
                      {p.emoji} {p.name}
                    </button>
                  ))}
                </div>
                {guess && (
                  <p style={{ fontSize: '0.82rem', marginTop: 6, color: guess === pest.id ? '#166534' : '#b45309', fontWeight: 700 }}>
                    {guess === pest.id
                      ? `Correct! It is ${pest.name}. Recommended natural remedy: ${REMEDIES.find((r) => r.id === pest.correctRemedy)?.name}.`
                      : `Good try — look closer at the clues and try another match!`}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="item-card">
              <strong>✅ No pests found!</strong>
              <p style={{ fontSize: '0.82rem', color: '#6c513a' }}>
                You can still nourish this crop with organic compost or beneficial insects to push it toward Gold harvest quality!
              </p>
            </div>
          )}

          <div>
            <strong style={{ fontSize: '0.88rem' }}>Step 2: Choose Eco-Friendly Protection</strong>
            <div style={{ display: 'grid', gap: 8, marginTop: 6 }}>
              {REMEDIES.map((r) => (
                <div key={r.id} className="item-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10 }}>
                  <div>
                    <strong style={{ fontSize: '0.85rem' }}>{r.emoji} {r.name}</strong>
                    <div style={{ fontSize: '0.75rem', color: '#6c513a' }}>{r.desc}</div>
                  </div>
                  <button
                    className="btn-green"
                    disabled={coins < r.cost}
                    onClick={() => {
                      applyPestRemedy(plot.id, r.id);
                      setActiveModal(null);
                    }}
                  >
                    {r.cost === 0 ? 'Apply Free' : `Use (${r.cost}c)`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
