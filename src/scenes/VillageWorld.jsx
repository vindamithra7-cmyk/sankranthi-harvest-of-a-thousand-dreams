import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { getGrassTexture, getRoadTexture } from '../utils/textures';
import { FarmArea } from './FarmArea';
import { MarketArea } from './MarketArea';
import { VillageHouses } from './VillageHouses';
import { FestivalGrounds } from './FestivalGrounds';
import { EnvironmentProps } from './EnvironmentProps';
import { VillageNPCs } from '../characters/VillageNPCs';
import { LivingDecorations } from '../village/LivingDecorations';
import { useGameStore } from '../systems/gameStore';
import { computeVillageIndicators } from '../systems/livingVillage';

function RainParticles({ active }) {
  const ref = useRef();
  const drops = useMemo(
    () =>
      Array.from({ length: 120 }, () => [
        (Math.random() - 0.5) * 70,
        Math.random() * 20,
        (Math.random() - 0.5) * 70,
      ]),
    []
  );
  useFrame((_, dt) => {
    if (!ref.current || !active) return;
    ref.current.children.forEach((m) => {
      m.position.y -= dt * 18;
      if (m.position.y < 0) m.position.y = 20;
    });
  });
  if (!active) return null;
  return (
    <group ref={ref}>
      {drops.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[0.04, 0.75, 0.04]} />
          <meshBasicMaterial color="#bae6fd" transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  );
}

export function VillageWorld() {
  const grassTex = useMemo(() => getGrassTexture(), []);
  const roadTex = useMemo(() => getRoadTexture(), []);
  const weather = useGameStore((s) => s.weather);
  const decorations = useGameStore((s) => s.decorations);
  const screen = useGameStore((s) => s.screen);
  const stats = useGameStore((s) => s.stats);
  const plots = useGameStore((s) => s.plots);
  const ownedUpgrades = useGameStore((s) => s.ownedUpgrades);
  const festivalPoints = useGameStore((s) => s.festivalPoints);
  const hearts = useGameStore((s) => s.hearts);
  const completedQuests = useGameStore((s) => s.completedQuests);

  const indicators = useMemo(
    () =>
      computeVillageIndicators({
        plots,
        ownedUpgrades,
        festivalPoints,
        decorations,
        hearts,
        completedQuests,
        stats,
      }),
    [plots, ownedUpgrades, festivalPoints, decorations, hearts, completedQuests, stats]
  );

  return (
    <group>
      {/* Main Lush Terrain Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial map={grassTex} roughness={0.96} />
      </mesh>

      {/* Main East-West Village Road */}
      <mesh position={[0, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[92, 5.2]} />
        <meshStandardMaterial map={roadTex} roughness={0.92} />
      </mesh>

      {/* Main North-South Road (to bridge & northern fields) */}
      <mesh position={[0, 0.022, -4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.2, 82]} />
        <meshStandardMaterial map={roadTex} roughness={0.92} />
      </mesh>

      {/* Godavari-inspired River */}
      <mesh position={[0, 0.03, -34.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[140, 9.2]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.14} metalness={0.18} />
      </mesh>
      {/* Sandy riverbanks */}
      <mesh position={[0, 0.025, -29.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[140, 1.5]} />
        <meshStandardMaterial color="#e7cf9c" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.025, -39.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[140, 1.5]} />
        <meshStandardMaterial color="#e7cf9c" roughness={0.95} />
      </mesh>

      {/* Wooden & Stone Arch Bridge */}
      <group position={[0, 0, -34.2]}>
        <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
          <boxGeometry args={[6.4, 0.45, 10.6]} />
          <meshStandardMaterial color="#a47148" />
        </mesh>
        <mesh position={[-3.0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.9, 10.6]} />
          <meshStandardMaterial color="#7a4c25" />
        </mesh>
        <mesh position={[3.0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.9, 10.6]} />
          <meshStandardMaterial color="#7a4c25" />
        </mesh>
      </group>

      {/* Connected Village Zones */}
      <FarmArea />
      <MarketArea visualStage={indicators.visualStage} />
      <VillageHouses />
      <FestivalGrounds bhogiDone={stats.bhogiDone > 0} />
      <EnvironmentProps visualStage={indicators.visualStage} />
      <VillageNPCs visualStage={indicators.visualStage} gangiredduDone={stats.gangiredduDone > 0} />
      <LivingDecorations
        decorations={decorations}
        visualStage={indicators.visualStage}
        isEnding={screen === 'ending'}
      />
      <RainParticles active={weather === 'rainy'} />
    </group>
  );
}
