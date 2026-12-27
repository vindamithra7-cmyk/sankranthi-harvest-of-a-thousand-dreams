import { useEffect } from 'react';
import { useGameStore } from '../systems/gameStore';

export function useGameLoop() {
  useEffect(() => {
    let last = performance.now();
    const simTimer = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.6, (now - last) / 1000);
      last = now;
      useGameStore.getState().tickSimulation(dt);
    }, 250);

    const saveTimer = setInterval(() => {
      const st = useGameStore.getState();
      if (st.screen === 'playing') {
        st.saveGame(true);
      }
    }, 15000);

    return () => {
      clearInterval(simTimer);
      clearInterval(saveTimer);
    };
  }, []);
}
