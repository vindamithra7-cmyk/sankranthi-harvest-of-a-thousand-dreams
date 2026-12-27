import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VillageWorld } from '../scenes/VillageWorld';
import { PlayerCharacter } from '../characters/PlayerCharacter';
import { useGameStore } from '../systems/gameStore';
import { WEATHER_TYPES } from '../data/crops';

// Realistic atmospheric sky dome gradient
function SkyDome({ topColor, horizonColor }) {
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(topColor) },
      uBottom: { value: new THREE.Color(horizonColor) },
    }),
    []
  );

  useEffect(() => {
    uniforms.uTop.value.set(topColor);
    uniforms.uBottom.value.set(horizonColor);
  }, [topColor, horizonColor, uniforms]);

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[165, 24, 16]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `}
        fragmentShader={`
          uniform vec3 uTop;
          uniform vec3 uBottom;
          varying vec3 vWorldPos;
          void main() {
            float h = clamp(normalize(vWorldPos).y * 1.6 + 0.08, 0.0, 1.0);
            vec3 col = mix(uBottom, uTop, pow(h, 0.65));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// Soft drifting volumetric-style cloud clusters
function DriftingClouds({ overcast }) {
  const groupRef = useRef();
  const clouds = useMemo(
    () => [
      [-45, 36, -65, 1.3],
      [18, 40, -78, 1.6],
      [62, 34, -45, 1.2],
      [-72, 38, -18, 1.4],
      [5, 42, -92, 1.8],
    ],
    []
  );
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.position.x = Math.sin(clock.getElapsedTime() * 0.018) * 14;
  });

  const col = overcast ? '#cbd5e1' : '#fffaf0';
  return (
    <group ref={groupRef}>
      {clouds.map(([x, y, z, s], i) => (
        <group key={i} position={[x, y, z]} scale={s}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[5.5, 10, 8]} />
            <meshStandardMaterial color={col} roughness={1} transparent opacity={0.82} />
          </mesh>
          <mesh position={[5.2, -0.8, 0.6]}>
            <sphereGeometry args={[4.2, 10, 8]} />
            <meshStandardMaterial color={col} roughness={1} transparent opacity={0.78} />
          </mesh>
          <mesh position={[-5.0, -1.0, -0.4]}>
            <sphereGeometry args={[4.0, 10, 8]} />
            <meshStandardMaterial color={col} roughness={1} transparent opacity={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function GameCanvas({ keysRef, joystickRef }) {
  const weather = useGameStore((s) => s.weather);
  const shadows = useGameStore((s) => s.settings.shadows);
  const sensitivity = useGameStore((s) => s.settings.cameraSensitivity);

  const cameraYawRef = useRef(0.18);
  const cameraPitchRef = useRef(0.5);
  const cameraDistRef = useRef(14.5);
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef();

  const w = WEATHER_TYPES[weather] || WEATHER_TYPES.sunny;
  const isOvercast = weather === 'rainy' || weather === 'cloudy';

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
      cameraPitchRef.current = Math.max(0.22, Math.min(1.15, cameraPitchRef.current + dy * 0.005 * sensitivity));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    const onWheel = (e) => {
      cameraDistRef.current = Math.max(6.5, Math.min(28, cameraDistRef.current + e.deltaY * 0.01));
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
        shadows={shadows ? 'soft' : false}
        dpr={[1, 2]}
        camera={{ fov: 44, near: 0.2, far: 260, position: [0, 14, 28] }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <SkyDome
          topColor={isOvercast ? w.skyTop : '#2e6eb5'}
          horizonColor={isOvercast ? w.fogColor : '#f7d9aa'}
        />
        <fog attach="fog" args={[isOvercast ? w.fogColor : '#edd9b8', 46, 138]} />

        {/* Cinematic Golden-Hour Indian Sunlight Rig */}
        <hemisphereLight
          args={[isOvercast ? '#d7e3ef' : '#ffe8be', '#3e5c2c', isOvercast ? 0.62 : 0.72]}
        />
        <directionalLight
          position={[-34, 28, -18]}
          intensity={isOvercast ? 0.9 : 2.1}
          color={isOvercast ? '#dce6f0' : '#ffdfad'}
          castShadow={shadows}
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
          shadow-camera-left={-46}
          shadow-camera-right={46}
          shadow-camera-top={46}
          shadow-camera-bottom={-46}
          shadow-camera-near={5}
          shadow-camera-far={135}
        />
        {/* Subtle cool sky fill light from opposite side for depth */}
        <directionalLight
          position={[32, 18, 28]}
          intensity={isOvercast ? 0.35 : 0.48}
          color="#a8d1f7"
        />

        {/* Radiant Sun Halo */}
        {weather !== 'rainy' && (
          <group position={[-68, 38, -82]}>
            <mesh>
              <sphereGeometry args={[5.5, 20, 20]} />
              <meshBasicMaterial color="#fff7d6" />
            </mesh>
            <mesh>
              <sphereGeometry args={[10.5, 16, 16]} />
              <meshBasicMaterial color="#fde68a" transparent opacity={0.22} />
            </mesh>
          </group>
        )}

        <DriftingClouds overcast={isOvercast} />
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
