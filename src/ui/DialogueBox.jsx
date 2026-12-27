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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: '#5b2806' }}>
              {dialogue.name}
            </strong>
            <span className="badge badge-amber">{dialogue.role}</span>
          </div>
          <p style={{ marginTop: 6, fontSize: '0.92rem', lineHeight: 1.48, color: '#3b2414' }}>
            {dialogue.text}
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, justifyContent: 'flex-end' }}>
            <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }} onClick={() => setDialogue(null)}>
              Close
            </button>
            <button className="btn-primary" style={{ padding: '6px 16px', fontSize: '0.82rem' }} onClick={quickAction}>
              {dialogue.npcId === 'grandpa' ? 'Open Journal' : 'Let’s Go!'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
