import React, { useState, useEffect } from 'react';
import { X, Flame } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { PONGAL_INGREDIENTS, PONGAL_SEQUENCE } from '../data/minigames';
import { soundEngine } from '../audio/soundEngine';

export function PongalChallenge() {
  const harvest = useGameStore((s) => s.harvest);
  const farmMilk = useGameStore((s) => s.farmMilk);
  const completePongal = useGameStore((s) => s.completePongal);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const [added, setAdded] = useState([]);
  const [stage, setStage] = useState('prep'); // prep | cook | done
  const [heat, setHeat] = useState(55);
  const [cookProg, setCookProg] = useState(0);
  const [score, setScore] = useState(0);

  const hasFarmRice = (harvest.paddy.bronze + harvest.paddy.silver + harvest.paddy.gold) > 0;
  const hasFarmSugar = (harvest.sugarcane.bronze + harvest.sugarcane.silver + harvest.sugarcane.gold) > 0;

  useEffect(() => {
    if (stage !== 'cook') return;
    const t = setInterval(() => {
      setCookProg((p) => {
        const speed = heat >= 45 && heat <= 75 ? 12 : heat > 75 ? 18 : 6;
        return Math.min(115, p + speed * 0.25);
      });
    }, 250);
    return () => clearInterval(t);
  }, [stage, heat]);

  const addIngredient = (ing) => {
    if (added.includes(ing.id)) return;
    soundEngine.playWater();
    const expected = PONGAL_SEQUENCE[added.length];
    if (ing.id === expected) {
      setScore((s) => s + 18);
    } else {
      setScore((s) => s + 8);
    }
    const next = [...added, ing.id];
    setAdded(next);
    if (next.length >= PONGAL_SEQUENCE.length) {
      setStage('cook');
    }
  };

  const stopCooking = () => {
    // Perfect Pongal overflows gently between 78% and 98%!
    const timingBonus = cookProg >= 78 && cookProg <= 98 ? 45 : cookProg >= 62 && cookProg <= 108 ? 25 : 10;
    const farmBonus = (hasFarmRice ? 15 : 0) + (hasFarmSugar ? 15 : 0) + (farmMilk > 0 ? 10 : 0);
    const total = score + timingBonus + farmBonus;
    setScore(total);
    completePongal(total, hasFarmRice, hasFarmSugar);
    setStage('done');
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🍯 Pongal Challenge — Community Kitchen</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span className={`badge ${hasFarmRice ? 'badge-green' : 'badge-amber'}`}>
              🌾 Farm Paddy: {hasFarmRice ? 'Bonus Ready!' : 'Using Village Supply'}
            </span>
            <span className={`badge ${hasFarmSugar ? 'badge-green' : 'badge-amber'}`}>
              🎋 Sugarcane: {hasFarmSugar ? 'Bonus Ready!' : 'Using Village Supply'}
            </span>
            <span className={`badge ${farmMilk > 0 ? 'badge-green' : 'badge-amber'}`}>
              🥛 Farm Milk: {farmMilk}
            </span>
          </div>

          {stage === 'prep' && (
            <>
              <div className="item-card highlight">
                <strong>Step 1: Add Ingredients in Traditional Order</strong>
                <div style={{ fontSize: '0.8rem', color: '#6c513a' }}>
                  Order: Water → Milk → Rice → Sugarcane/Jaggery → Cardamom & Ghee
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                  {added.map((id) => (
                    <span key={id} className="badge badge-green">
                      {PONGAL_INGREDIENTS.find((i) => i.id === id)?.emoji} {id}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
                {PONGAL_INGREDIENTS.map((ing) => (
                  <button
                    key={ing.id}
                    className="item-card"
                    disabled={added.includes(ing.id)}
                    onClick={() => addIngredient(ing)}
                    style={{ alignItems: 'center', opacity: added.includes(ing.id) ? 0.45 : 1 }}
                  >
                    <span style={{ fontSize: '1.7rem' }}>{ing.emoji}</span>
                    <strong style={{ fontSize: '0.82rem' }}>{ing.name}</strong>
                  </button>
                ))}
              </div>
            </>
          )}

          {stage === 'cook' && (
            <div className="item-card highlight" style={{ alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: '3.6rem' }}>{cookProg >= 78 && cookProg <= 98 ? '🍯✨' : '🍲'}</div>
              <strong>
                {cookProg >= 78 && cookProg <= 98
                  ? 'Pongalo Pongal! It’s overflowing perfectly — STOP NOW!'
                  : 'Keep heat in the golden zone (45–75%) and stop at 80–98%!'}
              </strong>
              <div style={{ width: '100%' }}>
                <div className="progress-track" style={{ height: 14 }}>
                  <div
                    className={`progress-fill ${cookProg >= 78 && cookProg <= 98 ? 'green' : ''}`}
                    style={{ width: `${Math.min(100, cookProg)}%` }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: 4 }}>
                  <span>Simmering</span>
                  <span style={{ color: '#166534', fontWeight: 800 }}>Sweet Spot: 78–98%</span>
                  <span>{Math.round(cookProg)}%</span>
                </div>
              </div>
              <label style={{ width: '100%', fontWeight: 700, fontSize: '0.84rem' }}>
                <Flame size={14} style={{ display: 'inline' }} /> Stove Heat: {heat}%
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={heat}
                  onChange={(e) => setHeat(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </label>
              <button className="btn-primary" onClick={stopCooking}>
                Stop & Serve Pongal!
              </button>
            </div>
          )}

          {stage === 'done' && (
            <div className="item-card highlight" style={{ textAlign: 'center' }}>
              <h3>🎉 Pongalo Pongal!</h3>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ea580c' }}>Score: {score}</div>
              <p style={{ fontSize: '0.84rem', color: '#6c513a' }}>
                Sweet aromatic Pongal served to all of Chintalapalle! Rewards added.
              </p>
              <button className="btn-primary" onClick={() => { setAdded([]); setCookProg(0); setScore(0); setStage('prep'); }}>
                Cook Another Pot
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
