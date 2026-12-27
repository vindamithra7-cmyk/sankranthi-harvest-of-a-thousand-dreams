import React from 'react';
import {
  Map,
  ScrollText,
  Backpack,
  Pause,
  Camera,
  Sparkles,
  Store,
  Droplets,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { CROPS, TOOLS, WEATHER_TYPES } from '../data/crops';
import { CHAPTERS } from '../data/chapters';
import { MAP_LANDMARKS } from '../data/village';
import { computeVillageIndicators } from '../systems/livingVillage';

export function HUD({ onInteract }) {
  const coins = useGameStore((s) => s.coins);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const hearts = useGameStore((s) => s.hearts);
  const chapter = useGameStore((s) => s.chapter);
  const weather = useGameStore((s) => s.weather);
  const day = useGameStore((s) => s.day);
  const selectedTool = useGameStore((s) => s.selectedTool);
  const selectedSeed = useGameStore((s) => s.selectedSeed);
  const seeds = useGameStore((s) => s.seeds);
  const waterTank = useGameStore((s) => s.waterTank);
  const compostBags = useGameStore((s) => s.compostBags);
  const plots = useGameStore((s) => s.plots);
  const nearbyStation = useGameStore((s) => s.nearbyStation);
  const nearbyNPC = useGameStore((s) => s.nearbyNPC);
  const nearbyPlotId = useGameStore((s) => s.nearbyPlotId);
  const selectedPlotId = useGameStore((s) => s.selectedPlotId);
  const playerPos = useGameStore((s) => s.playerPos);
  const stats = useGameStore((s) => s.stats);
  const decorations = useGameStore((s) => s.decorations);
  const ownedUpgrades = useGameStore((s) => s.ownedUpgrades);
  const completedQuests = useGameStore((s) => s.completedQuests);
  const muted = useGameStore((s) => s.settings.muted);

  const setSelectedTool = useGameStore((s) => s.setSelectedTool);
  const setSelectedSeed = useGameStore((s) => s.setSelectedSeed);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setScreen = useGameStore((s) => s.setScreen);
  const setPhotoMode = useGameStore((s) => s.setPhotoMode);
  const updateSettings = useGameStore((s) => s.updateSettings);

  const wInfo = WEATHER_TYPES[weather] || WEATHER_TYPES.sunny;
  const chapDef = CHAPTERS[chapter - 1] || CHAPTERS[0];

  const getStat = (key) => {
    if (key === 'hearts') return hearts;
    if (key === 'festivalPoints') return festivalPoints;
    return stats[key] ?? 0;
  };
  const nextObj = chapDef.objectives.find((o) => getStat(o.stat) < o.target) || chapDef.objectives[0];
  const objProgress = Math.min(nextObj.target, getStat(nextObj.stat));

  const inspectedPlot = plots.find((p) => p.id === (nearbyPlotId || selectedPlotId));
  const indicators = computeVillageIndicators({
    plots,
    ownedUpgrades,
    festivalPoints,
    decorations,
    hearts,
    completedQuests,
    stats,
  });

  // Mini-map projection: world [-44..44] -> [0..100%]
  const toPct = (val) => Math.max(4, Math.min(96, ((val + 44) / 88) * 100));

  let promptLabel = null;
  if (nearbyNPC) promptLabel = `Talk to ${nearbyNPC.name.split(' ')[0]}`;
  else if (nearbyStation) promptLabel = `${nearbyStation.emoji} ${nearbyStation.label}`;
  else if (nearbyPlotId) {
    const p = plots.find((x) => x.id === nearbyPlotId);
    if (p?.cropId && p.stage === 3) promptLabel = `Harvest ${CROPS[p.cropId].name}`;
    else if (p && !p.unlocked) promptLabel = 'Locked Plot (Expand Farm)';
    else promptLabel = `Use ${TOOLS.find((t) => t.id === selectedTool)?.name || 'Tool'} on Plot`;
  }

  return (
    <div className="ui-layer pointer-none">
      {/* Top Left: Currencies & Chapter Objective */}
      <div className="hud-top-left" style={{ pointerEvents: 'auto' }}>
        <div className="currency-bar">
          <div className="currency-pill gold" title="Coins">🪙 {coins}</div>
          <div className="currency-pill teal" title="Festival Points">✨ {festivalPoints}</div>
          <div className="currency-pill rose" title="Village Hearts">❤️ {hearts}</div>
        </div>

        <div className="objective-card" onClick={() => setActiveModal('journal')} style={{ cursor: 'pointer' }}>
          <div className="objective-chapter">
            Day {day} • {chapDef.title}
          </div>
          <div className="objective-text">
            {nextObj.label} ({objProgress}/{nextObj.target})
          </div>
          <div className="progress-track" style={{ height: 5, marginTop: 6 }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, (objProgress / Math.max(1, nextObj.target)) * 100)}%` }} />
          </div>
          <div className="objective-pillars">
            <span className="pillar-chip green">🌾 {indicators.prosperity}%</span>
            <span className="pillar-chip orange">🪔 {indicators.tradition}%</span>
            <span className="pillar-chip teal">🤝 {indicators.togetherness}%</span>
          </div>
        </div>
      </div>

      {/* Top Right: Weather, Quick Icons & Mini-map */}
      <div className="hud-top-right" style={{ pointerEvents: 'auto' }}>
        <div className="hud-actions-row">
          <div className="glass-panel weather-chip">
            {wInfo.emoji} {wInfo.label}
          </div>
          <button className="btn-icon accent-orange" title="Market" aria-label="Market" onClick={() => setActiveModal('market')}>
            <Store size={17} />
          </button>
          <button className="btn-icon accent-teal" title="Sankranthi Hub" aria-label="Sankranthi Hub" onClick={() => setActiveModal('festival')}>
            <Sparkles size={17} />
          </button>
          <button className="btn-icon" title="Quests (J)" aria-label="Quests" onClick={() => setActiveModal('journal')}>
            <ScrollText size={17} />
          </button>
          <button className="btn-icon" title="Inventory (I)" aria-label="Inventory" onClick={() => setActiveModal('inventory')}>
            <Backpack size={17} />
          </button>
          <button className="btn-icon" title="Photo Mode" aria-label="Photo Mode" onClick={() => setPhotoMode(true)}>
            <Camera size={17} />
          </button>
          <button className="btn-icon" title={muted ? 'Unmute' : 'Mute'} aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => updateSettings({ muted: !muted })}>
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button className="btn-icon" title="Pause (Esc)" aria-label="Pause" onClick={() => setScreen('paused')}>
            <Pause size={17} />
          </button>
        </div>

        {/* Live Mini-Map */}
        <div className="minimap-wrap" onClick={() => setActiveModal('map')} title="Open Village Map (M)">
          {/* River band */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: `${toPct(-38)}%`, height: '10%', background: 'linear-gradient(180deg, #0ea5e9, #14b8a6)' }} />
          {/* Roads */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: `${toPct(4) - 2}%`, height: '5%', background: '#dfb57f' }} />
          <div style={{ position: 'absolute', top: '6%', bottom: '8%', left: `${toPct(0) - 2}%`, width: '5%', background: '#dfb57f' }} />
          {/* Landmarks */}
          {MAP_LANDMARKS.map((lm) => (
            <div
              key={lm.id}
              style={{
                position: 'absolute',
                left: `${toPct(lm.x)}%`,
                top: `${toPct(lm.z)}%`,
                width: 9,
                height: 9,
                borderRadius: '50%',
                background: lm.color,
                border: '1.5px solid #fff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.28)',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
          {/* Player Marker */}
          <div
            style={{
              position: 'absolute',
              left: `${toPct(playerPos.x)}%`,
              top: `${toPct(playerPos.z)}%`,
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#fff',
              border: '3px solid #ea580c',
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 10px rgba(255,255,255,0.9)',
            }}
          />
          <div className="minimap-label">
            <Map size={10} /> M
          </div>
        </div>
      </div>

      {/* Plot Health Inspector Card (when near or hovering a crop plot) */}
      {inspectedPlot && inspectedPlot.unlocked && (
        <div className="glass-panel plot-inspector" style={{ pointerEvents: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--ink)' }}>
              {inspectedPlot.cropId
                ? `${CROPS[inspectedPlot.cropId].emoji} ${CROPS[inspectedPlot.cropId].name}`
                : 'Empty Farm Plot'}
            </strong>
            <span
              className={`badge ${
                inspectedPlot.healthColor === 'red'
                  ? 'badge-red'
                  : inspectedPlot.healthColor === 'yellow'
                  ? 'badge-amber'
                  : 'badge-green'
              }`}
            >
              {inspectedPlot.pestId ? 'Pest!' : inspectedPlot.healthColor === 'green' ? 'Healthy' : inspectedPlot.healthColor === 'yellow' ? 'Attention' : 'Critical'}
            </span>
          </div>
          {inspectedPlot.cropId && (
            <div style={{ marginBottom: 7 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', fontWeight: 700, marginBottom: 3 }}>
                <span>Growth</span>
                <span style={{ color: inspectedPlot.stage === 3 ? '#15803d' : 'var(--ink-soft)' }}>
                  {inspectedPlot.stage === 3 ? 'READY!' : `${Math.round(inspectedPlot.growth)}%`}
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill green" style={{ width: `${Math.round(inspectedPlot.growth)}%` }} />
              </div>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 10px', fontSize: '0.73rem', color: 'var(--ink-soft)' }}>
            <span>💧 Moisture: <b>{Math.round(inspectedPlot.moisture)}%</b></span>
            <span>🌿 Nutrients: <b>{Math.round(inspectedPlot.nutrients)}%</b></span>
            <span>✨ Quality: <b>{Math.round(inspectedPlot.soilQuality)}%</b></span>
            <span>🪴 Weeds: <b>{Math.round(inspectedPlot.weedLevel)}%</b></span>
          </div>
          {inspectedPlot.cropId && (
            <button
              className="btn-teal"
              style={{ width: '100%', padding: '6px 10px', marginTop: 9, fontSize: '0.75rem' }}
              onClick={() => useGameStore.getState().useToolOnPlot(inspectedPlot.id, 'inspect')}
            >
              🔍 Inspect Crop / Pests
            </button>
          )}
        </div>
      )}

      {/* Bottom Center: Interact Prompt + Seed Selector + Farming Toolbar */}
      <div className="hud-bottom-center" style={{ pointerEvents: 'auto' }}>
        {promptLabel && (
          <button className="interact-prompt" onClick={onInteract}>
            <span className="key-cap">E</span>
            <span>{promptLabel}</span>
          </button>
        )}

        {selectedTool === 'seed' && (
          <div className="glass-panel seed-strip">
            {Object.values(CROPS).map((c) => {
              const count = seeds[c.id] || 0;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedSeed(c.id)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 999,
                    fontSize: '0.77rem',
                    fontWeight: 800,
                    background: selectedSeed === c.id ? 'linear-gradient(135deg, #f97316, #ea580c)' : 'rgba(255,255,255,0.78)',
                    color: selectedSeed === c.id ? '#fff' : '#3a2210',
                    border: selectedSeed === c.id ? '1.5px solid #fff3' : '1.5px solid rgba(146,94,34,0.16)',
                    opacity: count > 0 ? 1 : 0.45,
                  }}
                >
                  {c.emoji} {count}
                </button>
              );
            })}
          </div>
        )}

        <div className="toolbar">
          {TOOLS.map((t) => {
            const badge =
              t.id === 'water'
                ? `${waterTank}%`
                : t.id === 'compost'
                ? `${compostBags}`
                : t.id === 'seed'
                ? `${seeds[selectedSeed] || 0}`
                : null;
            return (
              <button
                key={t.id}
                className={`tool-slot ${selectedTool === t.id ? 'active' : ''}`}
                onClick={() => setSelectedTool(t.id)}
                title={`${t.name}: ${t.desc}`}
              >
                <span className="tool-key">{t.key}</span>
                <span style={{ fontSize: '1.26rem', lineHeight: 1.1 }}>{t.emoji}</span>
                <span className="tool-label">{t.name}</span>
                {badge !== null && (
                  <span className="tool-badge">
                    {t.id === 'water' && <Droplets size={9} />}
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
