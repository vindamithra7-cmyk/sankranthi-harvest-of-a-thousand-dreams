import React from 'react';
import { useGameStore } from '../systems/gameStore';

export function DialogueBox() {
  const dialogue = useGameStore((s) => s.dialogue);
  const setDialogue = useGameStore((s) => s.setDialogue);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  if (!dialogue) return null;

  const quickAction = () => {
    const id = dialogue.npcId;
    setDialogue(null);
    if (id === 'lakshmi') setActiveModal('shop');
    else if (id === 'raju') setActiveModal('market');
    else if (id === 'chinni') setActiveModal('muggu');
    else if (id === 'balu') setActiveModal('kite');
    else if (id === 'gangireddu_artist') setActiveModal('gangireddu');
    else if (id === 'grandpa') setActiveModal('journal');
  };

  return (
    <div className="dialogue-overlay">
      <div className="dialogue-box">
        <div className="dialogue-avatar">{dialogue.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', color: '#542304' }}>
              {dialogue.name}
            </strong>
            <span className="badge badge-sky">{dialogue.role}</span>
          </div>
          <p style={{ marginTop: 7, fontSize: '0.92rem', lineHeight: 1.52, color: 'var(--ink-soft)' }}>
            {dialogue.text}
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
            <button className="btn-secondary" style={{ padding: '7px 15px', fontSize: '0.82rem' }} onClick={() => setDialogue(null)}>
              Close
            </button>
            <button className="btn-primary" style={{ padding: '7px 17px', fontSize: '0.82rem' }} onClick={quickAction}>
              {dialogue.npcId === 'grandpa' ? 'Open Journal' : 'Let’s Go!'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
