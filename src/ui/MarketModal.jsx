import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { CROPS, CROP_LIST, HARVEST_GRADES } from '../data/crops';
import { BUYERS, MARKET_EVENTS } from '../data/market';
import { UPGRADES, DECORATIONS } from '../data/upgrades';
import { calculateUnitPrice, getBestBuyerForCrop } from '../systems/economyLogic';

export function MarketModal({ initialTab = 'sell' }) {
  const [tab, setTab] = useState(initialTab);
  const [selectedBuyer, setSelectedBuyer] = useState('veg_seller');

  const coins = useGameStore((s) => s.coins);
  const hearts = useGameStore((s) => s.hearts);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const chapter = useGameStore((s) => s.chapter);
  const harvest = useGameStore((s) => s.harvest);
  const marketEvent = useGameStore((s) => s.marketEvent);
  const orders = useGameStore((s) => s.orders);
  const completedOrders = useGameStore((s) => s.completedOrders);
  const ownedUpgrades = useGameStore((s) => s.ownedUpgrades);
  const decorations = useGameStore((s) => s.decorations);

  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const sellCrop = useGameStore((s) => s.sellCrop);
  const fulfillOrder = useGameStore((s) => s.fulfillOrder);
  const buySeed = useGameStore((s) => s.buySeed);
  const buyCompost = useGameStore((s) => s.buyCompost);
  const buyUpgrade = useGameStore((s) => s.buyUpgrade);
  const buyDecoration = useGameStore((s) => s.buyDecoration);

  const eventInfo = MARKET_EVENTS.find((e) => e.id === marketEvent) || MARKET_EVENTS[0];
  const hasStorage = ownedUpgrades.includes('storage_barn');

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🏪 Chintalapalle Market & Shop</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="badge badge-amber">🪙 {coins}</span>
            <span className="badge badge-rose">❤️ {hearts}</span>
            <span className="badge badge-green">✨ {festivalPoints}</span>
            <button className="btn-icon" onClick={() => setActiveModal(null)}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="tab-bar">
          {[
            ['sell', '💰 Sell Harvest'],
            ['orders', '📦 Orders'],
            ['seeds', '🌱 Seeds & Compost'],
            ['upgrades', '🚜 Upgrades'],
            ['decor', '🌼 Festival Decor'],
          ].map(([id, label]) => (
            <button key={id} className={`tab-btn ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        <div className="modal-body">
          {/* Live Market Event Banner */}
          <div className="item-card highlight" style={{ marginBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div>
              <strong>{eventInfo.emoji} {eventInfo.label}</strong>
              <div style={{ fontSize: '0.82rem', color: '#6c513a' }}>{eventInfo.desc}</div>
            </div>
            {hasStorage && <span className="badge badge-green">+10% Granary Bonus Active</span>}
          </div>

          {tab === 'sell' && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                {BUYERS.map((b) => (
                  <button
                    key={b.id}
                    className={`tab-btn ${selectedBuyer === b.id ? 'active' : ''}`}
                    onClick={() => setSelectedBuyer(b.id)}
                  >
                    {b.emoji} {b.name}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.82rem', color: '#6c513a', marginBottom: 12 }}>
                {BUYERS.find((b) => b.id === selectedBuyer)?.note}
              </p>

              <div className="card-grid">
                {CROP_LIST.map((crop) => {
                  const inv = harvest[crop.id] || { bronze: 0, silver: 0, gold: 0 };
                  const total = inv.bronze + inv.silver + inv.gold;
                  const best = getBestBuyerForCrop(crop.id, 'bronze', marketEvent, hasStorage);
                  return (
                    <div key={crop.id} className={`item-card ${total > 0 ? 'highlight' : ''}`}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong>{crop.emoji} {crop.name}</strong>
                        <span className="badge badge-amber">In barn: {total}</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#6c513a' }}>
                        Best buyer: {best.buyer.emoji} {best.buyer.shortName || best.buyer.name} ({best.price}c)
                      </div>
                      {['bronze', 'silver', 'gold'].map((g) => {
                        const qty = inv[g] || 0;
                        const price = calculateUnitPrice(crop.id, g, selectedBuyer, marketEvent, hasStorage);
                        return (
                          <div key={g} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                            <span className={`badge ${HARVEST_GRADES[g].badge}`}>
                              {HARVEST_GRADES[g].label}: {qty}
                            </span>
                            <button
                              className="btn-green"
                              style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                              disabled={qty <= 0}
                              onClick={() => sellCrop(crop.id, g, selectedBuyer, 1)}
                            >
                              Sell ({price}c)
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'orders' && (
            <div className="card-grid">
              {orders.map((ord) => {
                const done = completedOrders.includes(ord.id);
                const crop = CROPS[ord.cropId];
                const inv = harvest[ord.cropId] || { bronze: 0, silver: 0, gold: 0 };
                const avail =
                  ord.minGrade === 'gold'
                    ? inv.gold
                    : ord.minGrade === 'silver'
                    ? inv.silver + inv.gold
                    : inv.bronze + inv.silver + inv.gold;
                return (
                  <div key={ord.id} className={`item-card ${!done && avail >= ord.qty ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{ord.title}</strong>
                      <span className={`badge ${done ? 'badge-green' : 'badge-sky'}`}>
                        {done ? 'Delivered' : ord.type}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem' }}>
                      Deliver <b>{ord.qty}× {crop.emoji} {crop.name}</b> ({ord.minGrade}+)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>
                      Have: {avail}/{ord.qty} • Reward: <b>{ord.rewardCoins}c</b>, +{ord.rewardHearts}❤, +{ord.rewardFestival}✨
                    </div>
                    {!done && (
                      <button
                        className="btn-primary"
                        disabled={avail < ord.qty}
                        onClick={() => fulfillOrder(ord.id)}
                      >
                        Deliver Order
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'seeds' && (
            <div className="card-grid">
              {CROP_LIST.map((crop) => {
                const locked = crop.unlockChapter > chapter;
                return (
                  <div key={crop.id} className="item-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{crop.emoji} {crop.name}</strong>
                      <span className="badge badge-amber">{crop.seedCost}c / seed</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>{crop.description}</div>
                    <div style={{ fontSize: '0.74rem' }}>
                      Sells ~{crop.basePrice}c • Prefers {crop.sunPref === 'sunny' ? '☀️ Sun' : '☁️ Mild Clouds'}
                    </div>
                    <button
                      className="btn-primary"
                      disabled={locked || coins < crop.seedCost * 2}
                      onClick={() => buySeed(crop.id, 2)}
                    >
                      {locked ? `Unlocks Ch. ${crop.unlockChapter}` : `Buy 2 Seeds (${crop.seedCost * 2}c)`}
                    </button>
                  </div>
                );
              })}
              <div className="item-card highlight">
                <strong>🪴 Organic Compost Pack</strong>
                <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>
                  3 bags of rich compost to raise nutrients, soil quality, and cure blight naturally.
                </div>
                <button className="btn-green" disabled={coins < 20} onClick={buyCompost}>
                  Buy 3 Bags (20c)
                </button>
              </div>
            </div>
          )}

          {tab === 'upgrades' && (
            <div className="card-grid">
              {UPGRADES.map((up) => {
                const owned = ownedUpgrades.includes(up.id);
                const reqMet = !up.requires || ownedUpgrades.includes(up.requires);
                return (
                  <div key={up.id} className={`item-card ${owned ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{up.emoji} {up.name}</strong>
                      {owned && <span className="badge badge-green">Owned</span>}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6c513a' }}>{up.desc}</div>
                    {!owned && (
                      <button
                        className="btn-primary"
                        disabled={!reqMet || coins < up.costCoins || hearts < up.costHearts}
                        onClick={() => buyUpgrade(up.id)}
                      >
                        {!reqMet ? 'Requires Prior Expansion' : `Buy (${up.costCoins}c${up.costHearts ? ` + ${up.costHearts}❤` : ''})`}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'decor' && (
            <div className="card-grid">
              {DECORATIONS.map((d) => {
                const owned = decorations.includes(d.id);
                return (
                  <div key={d.id} className={`item-card ${owned ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{d.emoji} {d.name}</strong>
                      {owned && <span className="badge badge-green">Placed!</span>}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6c513a' }}>{d.desc}</div>
                    {!owned && (
                      <button
                        className="btn-primary"
                        disabled={coins < d.costCoins || festivalPoints < d.costFP}
                        onClick={() => buyDecoration(d.id)}
                      >
                        Place ({d.costCoins}c + {d.costFP}✨)
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
