import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { VillageWorld } from '../scenes/VillageWorld';
import { PlayerCharacter } from '../characters/PlayerCharacter';
import { useGameStore } from '../systems/gameStore';
import { WEATHER_TYPES } from '../data/crops';

export function GameCanvas({ keysRef, joystickRef }) {
  const weather = useGameStore((s) => s.weather);
  const shadows = useGameStore((s) => s.settings.shadows);
  const sensitivity = useGameStore((s) => s.settings.cameraSensitivity);

  const cameraYawRef = useRef(0.18);
  const cameraPitchRef = useRef(0.58);
  const cameraDistRef = useRef(15.5);
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef();

  const w = WEATHER_TYPES[weather] || WEATHER_TYPES.sunny;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onDown = (e) => {
      if (e.button === 2 || e.button === 0) {
        draggingRef.current = true;
        lastPtrRef.current = { x: e.clientX, y: e.clientY };
      }
    };
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPtrRef.current.x;
      const dy = e.clientY - lastPtrRef.current.y;
      lastPtrRef.current = { x: e.clientX, y: e.clientY };
      cameraYawRef.current -= dx * 0.0065 * sensitivity;
      cameraPitchRef.current = Math.max(0.28, Math.min(1.18, cameraPitchRef.current + dy * 0.005 * sensitivity));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    const onWheel = (e) => {
      cameraDistRef.current = Math.max(8, Math.min(28, cameraDistRef.current + e.deltaY * 0.01));
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('wheel', onWheel);
    };
  }, [sensitivity]);

  return (
    <div ref={containerRef} className="canvas-layer" style={{ background: `linear-gradient(180deg, ${w.skyTop} 0%, ${w.skyBottom} 100%)` }}>
      <Canvas
        shadows={shadows}
        dpr={[1, 1.8]}
        camera={{ fov: 46, near: 0.2, far: 220, position: [0, 16, 30] }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
      >
        <color attach="background" args={[w.fogColor]} />
        <fog attach="fog" args={[w.fogColor, 48, 125]} />

        <hemisphereLight args={['#fff6dc', '#5f8a42', w.ambient]} />
        <directionalLight
          position={[28, 38, 22]}
          intensity={weather === 'rainy' ? 0.95 : 1.55}
          color={w.sunColor}
          castShadow={shadows}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-42}
          shadow-camera-right={42}
          shadow-camera-top={42}
          shadow-camera-bottom={-42}
          shadow-camera-near={5}
          shadow-camera-far={120}
        />

        {/* Warm glowing sun disc in sky */}
        {weather !== 'rainy' && (
          <mesh position={[-35, 38, -58]}>
            <sphereGeometry args={[5.2, 16, 16]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>
        )}

        <VillageWorld />
        <PlayerCharacter
          keysRef={keysRef}
          joystickRef={joystickRef}
          cameraYawRef={cameraYawRef}
          cameraPitchRef={cameraPitchRef}
          cameraDistRef={cameraDistRef}
        />
      </Canvas>
    </div>
  );
}
