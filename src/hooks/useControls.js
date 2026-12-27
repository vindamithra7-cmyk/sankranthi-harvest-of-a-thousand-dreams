import { useEffect, useRef } from 'react';
import { useGameStore } from '../systems/gameStore';
import { TOOLS } from '../data/crops';

export function useControls(onInteract) {
  const keysRef = useRef({});
  const joystickRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      const k = e.key.toLowerCase();
      keysRef.current[k] = true;

      const store = useGameStore.getState();
      if (store.screen !== 'playing' && store.screen !== 'paused') return;

      if (k === 'escape') {
        if (store.photoMode) {
          store.setPhotoMode(false);
        } else if (store.activeModal) {
          store.setActiveModal(null);
        } else if (store.dialogue) {
          store.setDialogue(null);
        } else {
          store.setScreen(store.screen === 'paused' ? 'playing' : 'paused');
        }
        return;
      }

      if (store.screen !== 'playing') return;

      if (k === 'm') {
        store.setActiveModal(store.activeModal === 'map' ? null : 'map');
        return;
      }
      if (k === 'j') {
        store.setActiveModal(store.activeModal === 'journal' ? null : 'journal');
        return;
      }
      if (k === 'i') {
        store.setActiveModal(store.activeModal === 'inventory' ? null : 'inventory');
        return;
      }

      if (k === 'e' && !store.activeModal) {
        onInteract?.();
        return;
      }

      const tool = TOOLS.find((t) => t.key === k);
      if (tool) {
        store.setSelectedTool(tool.id);
      }
    };

    const onKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [onInteract]);

  return { keysRef, joystickRef };
}
