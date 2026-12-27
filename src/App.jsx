import React, { useCallback } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GameCanvas } from './components/GameCanvas';
import { useControls } from './hooks/useControls';
import { useGameLoop } from './hooks/useGameLoop';
import { useGameStore } from './systems/gameStore';

import { MainMenu } from './ui/MainMenu';
import { HUD } from './ui/HUD';
import { MobileControls } from './ui/MobileControls';
import { ToastNotifications } from './ui/ToastNotifications';
import { DialogueBox } from './ui/DialogueBox';
import { MarketModal } from './ui/MarketModal';
import { PestDetectiveModal } from './ui/PestDetectiveModal';
import { QuestJournalModal } from './ui/QuestJournalModal';
import { InventoryModal } from './ui/InventoryModal';
import { MapModal } from './ui/MapModal';
import { FestivalHubModal } from './ui/FestivalHubModal';
import { SettingsModal } from './ui/SettingsModal';
import { HowToPlayModal } from './ui/HowToPlayModal';
import { PauseMenu } from './ui/PauseMenu';
import { PhotoModeOverlay } from './ui/PhotoModeOverlay';
import { VictoryEnding } from './ui/VictoryEnding';

import { MugguMaster } from './minigames/MugguMaster';
import { KiteChampionship } from './minigames/KiteChampionship';
import { PongalChallenge } from './minigames/PongalChallenge';
import { CyclingChallenge } from './minigames/CyclingChallenge';
import { BhogiRitual } from './minigames/BhogiRitual';
import { GangiredduParade } from './minigames/GangiredduParade';
import { RoosterParade } from './minigames/RoosterParade';

function GameShell() {
  useGameLoop();

  const screen = useGameStore((s) => s.screen);
  const activeModal = useGameStore((s) => s.activeModal);
  const photoMode = useGameStore((s) => s.photoMode);

  const handleInteract = useCallback(() => {
    const s = useGameStore.getState();
    if (s.screen !== 'playing' || s.activeModal) return;

    if (s.nearbyNPC) {
      s.setDialogue({
        npcId: s.nearbyNPC.id,
        name: s.nearbyNPC.name,
        role: s.nearbyNPC.role,
        emoji: s.nearbyNPC.emoji,
        text: s.nearbyNPC.greeting,
      });
      return;
    }

    if (s.nearbyStation) {
      const act = s.nearbyStation.action;
      if (act === 'irrigation') s.toggleIrrigation();
      else if (act === 'cattle') s.tendCattle();
      else if (act === 'celebration') s.setActiveModal('festival');
      else s.setActiveModal(act);
      return;
    }

    if (s.nearbyPlotId) {
      s.useToolOnPlot(s.nearbyPlotId);
    }
  }, []);

  const { keysRef, joystickRef } = useControls(handleInteract);

  return (
    <div className="app-root">
      <GameCanvas keysRef={keysRef} joystickRef={joystickRef} />

      {screen === 'menu' && <MainMenu />}

      {screen === 'playing' && !photoMode && (
        <>
          <HUD onInteract={handleInteract} />
          <MobileControls joystickRef={joystickRef} onInteract={handleInteract} />
          <DialogueBox />
        </>
      )}

      {screen === 'playing' && photoMode && <PhotoModeOverlay />}

      {screen === 'paused' && <PauseMenu />}

      {screen === 'ending' && <VictoryEnding />}

      {/* Modals & Playable Festival Mini-Games */}
      {activeModal === 'market' && <MarketModal initialTab="sell" />}
      {activeModal === 'shop' && <MarketModal initialTab="seeds" />}
      {activeModal === 'pest' && <PestDetectiveModal />}
      {activeModal === 'journal' && <QuestJournalModal />}
      {activeModal === 'inventory' && <InventoryModal />}
      {activeModal === 'map' && <MapModal />}
      {activeModal === 'festival' && <FestivalHubModal />}
      {activeModal === 'settings' && <SettingsModal />}
      {activeModal === 'howto' && <HowToPlayModal />}

      {activeModal === 'muggu' && <MugguMaster />}
      {activeModal === 'kite' && <KiteChampionship />}
      {activeModal === 'pongal' && <PongalChallenge />}
      {activeModal === 'cycling' && <CyclingChallenge />}
      {activeModal === 'bhogi' && <BhogiRitual />}
      {activeModal === 'gangireddu' && <GangiredduParade />}
      {activeModal === 'rooster' && <RoosterParade />}

      <ToastNotifications />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GameShell />
    </ErrorBoundary>
  );
}
