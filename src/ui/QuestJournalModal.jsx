import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useGameStore } from '../systems/gameStore';
import { CHAPTERS } from '../data/chapters';
import { SIDE_QUESTS, DAILY_REQUESTS } from '../data/quests';
import { NPC_DATA } from '../data/village';
import { computeVillageIndicators } from '../systems/livingVillage';

export function QuestJournalModal() {
  const [tab, setTab] = useState('chapters');
  const chapter = useGameStore((s) => s.chapter);
  const completedChapters = useGameStore((s) => s.completedChapters);
  const completedQuests = useGameStore((s) => s.completedQuests);
  const claimedDailies = useGameStore((s) => s.claimedDailies);
  const dailySnapshot = useGameStore((s) => s.dailySnapshot);
  const stats = useGameStore((s) => s.stats);
  const hearts = useGameStore((s) => s.hearts);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const plots = useGameStore((s) => s.plots);
  const ownedUpgrades = useGameStore((s) => s.ownedUpgrades);
  const decorations = useGameStore((s) => s.decorations);

  const claimDailyRequest = useGameStore((s) => s.claimDailyRequest);
  const triggerGrandCelebration = useGameStore((s) => s.triggerGrandCelebration);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const getStat = (key) => {
    if (key === 'hearts') return hearts;
    if (key === 'festivalPoints') return festivalPoints;
    return stats[key] ?? 0;
  };

  const indicators = computeVillageIndicators({
    plots,
    ownedUpgrades,
    festivalPoints,
    decorations,
    hearts,
    completedQuests,
    stats,
  });

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📜 Village Chronicle & Quests</h2>
          <button className="btn-icon" onClick={() => setActiveModal(null)}>
            <X size={18} />
          </button>
        </div>

        <div className="tab-bar">
          <button className={`tab-btn ${tab === 'chapters' ? 'active' : ''}`} onClick={() => setTab('chapters')}>
            📖 5-Chapter Story
          </button>
          <button className={`tab-btn ${tab === 'quests' ? 'active' : ''}`} onClick={() => setTab('quests')}>
            🤝 Villager Quests
          </button>
          <button className={`tab-btn ${tab === 'daily' ? 'active' : ''}`} onClick={() => setTab('daily')}>
            ☀️ Daily Requests
          </button>
        </div>

        <div className="modal-body">
          {/* Living Village Community Indicators */}
          <div className="item-card highlight" style={{ marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>🌾 Prosperity: {indicators.prosperity}%</div>
                <div className="progress-track" style={{ marginTop: 4 }}><div className="progress-fill green" style={{ width: `${indicators.prosperity}%` }} /></div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>🪔 Tradition: {indicators.tradition}%</div>
                <div className="progress-track" style={{ marginTop: 4 }}><div className="progress-fill" style={{ width: `${indicators.tradition}%` }} /></div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>🤝 Togetherness: {indicators.togetherness}%</div>
                <div className="progress-track" style={{ marginTop: 4 }}><div className="progress-fill rose" style={{ width: `${indicators.togetherness}%` }} /></div>
              </div>
            </div>
            {indicators.overall >= 50 && (
              <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn-primary" onClick={triggerGrandCelebration}>
                  🎉 Host Grand Sankranthi Celebration Now!
                </button>
              </div>
            )}
          </div>

          {tab === 'chapters' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CHAPTERS.map((ch, idx) => {
                const num = idx + 1;
                const isDone = completedChapters.includes(num);
                const isCurrent = chapter === num;
                return (
                  <div key={num} className={`item-card ${isCurrent ? 'highlight' : ''}`} style={{ opacity: num > chapter ? 0.65 : 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{ch.title}</strong>
                      <span className={`badge ${isDone ? 'badge-green' : isCurrent ? 'badge-amber' : 'badge-silver'}`}>
                        {isDone ? 'Completed' : isCurrent ? 'Active' : 'Upcoming'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#6c513a' }}>{ch.story}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 6 }}>
                      {ch.objectives.map((o) => {
                        const val = Math.min(o.target, getStat(o.stat));
                        const ok = val >= o.target;
                        return (
                          <div key={o.id} style={{ fontSize: '0.78rem', color: ok ? '#166534' : '#3a2210', fontWeight: ok ? 700 : 500 }}>
                            {ok ? '✅' : '⬜'} {o.label} ({val}/{o.target})
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#b45309', fontWeight: 700 }}>{ch.unlockText}</div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'quests' && (
            <div className="card-grid">
              {SIDE_QUESTS.map((q) => {
                const npc = NPC_DATA.find((n) => n.id === q.npcId);
                const done = completedQuests.includes(q.id);
                const cur = Math.min(q.target, getStat(q.stat));
                return (
                  <div key={q.id} className={`item-card ${done ? 'highlight' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{npc?.emoji} {q.title}</strong>
                      <span className={`badge ${done ? 'badge-green' : 'badge-amber'}`}>
                        {done ? 'Done!' : `${cur}/${q.target}`}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6c513a' }}>{q.desc}</div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#9a3412' }}>
                      Reward: {q.rewards.coins}c • +{q.rewards.hearts}❤ • +{q.rewards.festivalPoints}✨
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'daily' && (
            <div className="card-grid">
              {DAILY_REQUESTS.map((d) => {
                const prog = Math.max(0, (stats[d.stat] || 0) - (dailySnapshot[d.stat] || 0));
                const claimed = claimedDailies.includes(d.id);
                const ready = prog >= d.delta && !claimed;
                return (
                  <div key={d.id} className={`item-card ${ready ? 'highlight' : ''}`}>
                    <strong>{d.label}</strong>
                    <div className="progress-track">
                      <div className="progress-fill green" style={{ width: `${Math.min(100, (prog / d.delta) * 100)}%` }} />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#6c513a' }}>
                      Progress: {Math.min(prog, d.delta)}/{d.delta} • +{d.rewardCoins}c +{d.rewardHearts}❤
                    </div>
                    <button
                      className={claimed ? 'btn-secondary' : 'btn-green'}
                      disabled={!ready}
                      onClick={() => claimDailyRequest(d.id)}
                    >
                      {claimed ? 'Claimed' : ready ? 'Claim Reward' : 'In Progress'}
                    </button>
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
