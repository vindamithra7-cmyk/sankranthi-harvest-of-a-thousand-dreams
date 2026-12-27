import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { CROP_LIST, HARVEST_GRADES } from '../data/crops';
import { MUGGU_PATTERNS, KITE_MODELS } from '../data/minigames';
import { SOUVENIRS } from '../data/quests';

export function InventoryModal() {
  const [tab, setTab] = useState('barn');
  const seeds = useGameStore((s) => s.seeds);
  const harvest = useGameStore((s) => s.harvest);
  const farmMilk = useGameStore((s) => s.farmMilk);
  const compostBags = useGameStore((s) => s.compostBags);
  const discoveredCrops = useGameStore((s) => s.discoveredCrops);
  const completedMuggulu = useGameStore((s) => s.completedMuggulu);
  const unlockedKites = useGameStore((s) => s.unlockedKites);
  const souvenirs = useGameStore((s) => s.souvenirs);
  const bestKiteScore = useGameStore((s) => s.bestKiteScore);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🎒 Barn Inventory & Collection Book</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>

        <div className="tab-bar">
          <button className={`tab-btn ${tab === 'barn' ? 'active' : ''}`} onClick={() => setTab('barn')}>
            🧺 Produce & Supplies
          </button>
          <button className={`tab-btn ${tab === 'crops' ? 'active' : ''}`} onClick={() => setTab('crops')}>
            🌾 Crop Book ({discoveredCrops.length}/6)
          </button>
          <button className={`tab-btn ${tab === 'festival' ? 'active' : ''}`} onClick={() => setTab('festival')}>
            🏆 Muggulu, Kites & Souvenirs
          </button>
        </div>

        <div className="modal-body">
          {tab === 'barn' && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <span className="badge badge-sky" style={{ fontSize: '0.84rem', padding: '6px 12px' }}>🥛 Farm Milk: {farmMilk}</span>
                <span className="badge badge-green" style={{ fontSize: '0.84rem', padding: '6px 12px' }}>🪴 Compost Bags: {compostBags}</span>
                <span className="badge badge-amber" style={{ fontSize: '0.84rem', padding: '6px 12px' }}>🪁 Best Kite Score: {bestKiteScore}</span>
              </div>
              <div className="card-grid">
                {CROP_LIST.map((c) => {
                  const inv = harvest[c.id] || { bronze: 0, silver: 0, gold: 0 };
                  return (
                    <div key={c.id} className="item-card">
                      <strong>{c.emoji} {c.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>Seeds owned: <b>{seeds[c.id] || 0}</b></div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {['bronze', 'silver', 'gold'].map((g) => (
                          <span key={g} className={`badge ${HARVEST_GRADES[g].badge}`}>
                            {HARVEST_GRADES[g].label}: {inv[g] || 0}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'crops' && (
            <div className="card-grid">
              {CROP_LIST.map((c) => {
                const found = discoveredCrops.includes(c.id);
                return (
                  <div key={c.id} className={`item-card ${found ? 'highlight' : ''}`} style={{ opacity: found ? 1 : 0.6 }}>
                    <strong>{c.emoji} {c.name}</strong>
                    <div style={{ fontSize: '0.76rem', color: '#9a3412', fontWeight: 700 }}>{c.telugu}</div>
                    <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>{c.description}</div>
                    <span className={`badge ${found ? 'badge-green' : 'badge-silver'}`}>
                      {found ? 'Discovered!' : `Chapter ${c.unlockChapter}`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'festival' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <strong>🎨 Muggu Collection ({completedMuggulu.length}/{MUGGU_PATTERNS.length})</strong>
                <div className="card-grid" style={{ marginTop: 8 }}>
                  {MUGGU_PATTERNS.map((p) => (
                    <div key={p.id} className={`item-card ${completedMuggulu.includes(p.id) ? 'highlight' : ''}`}>
                      <strong>{p.name}</strong>
                      <span className={`badge ${completedMuggulu.includes(p.id) ? 'badge-green' : 'badge-silver'}`}>
                        {completedMuggulu.includes(p.id) ? 'Completed' : p.difficulty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <strong>🪁 Kite Collection ({unlockedKites.length}/{KITE_MODELS.length})</strong>
                <div className="card-grid" style={{ marginTop: 8 }}>
                  {KITE_MODELS.map((k) => (
                    <div key={k.id} className={`item-card ${unlockedKites.includes(k.id) ? 'highlight' : ''}`}>
                      <strong>{k.emoji} {k.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>{k.controlDesc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <strong>🏅 Festival Souvenirs ({souvenirs.length}/{SOUVENIRS.length})</strong>
                <div className="card-grid" style={{ marginTop: 8 }}>
                  {SOUVENIRS.map((sv) => {
                    const got = souvenirs.includes(sv.id);
                    return (
                      <div key={sv.id} className={`item-card ${got ? 'highlight' : ''}`} style={{ opacity: got ? 1 : 0.6 }}>
                        <strong>{sv.emoji} {sv.name}</strong>
                        <span style={{ fontSize: '0.76rem', color: '#6c513a' }}>{got ? 'Unlocked!' : sv.unlockText}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
