import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { getGrassTextures, getRoadTextures, getWaterBumpTexture, getWoodTexture } from '../utils/textures';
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
      Array.from({ length: 140 }, () => [
        (Math.random() - 0.5) * 76,
        Math.random() * 22,
        (Math.random() - 0.5) * 76,
      ]),
    []
  );
  useFrame((_, dt) => {
    if (!ref.current || !active) return;
    ref.current.children.forEach((m) => {
      m.position.y -= dt * 20;
      if (m.position.y < 0) m.position.y = 22;
    });
  });
  if (!active) return null;
  return (
    <group ref={ref}>
      {drops.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[0.035, 0.85, 0.035]} />
          <meshBasicMaterial color="#cde7f8" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

// Gently rippling Godavari water plane
function AnimatedRiver() {
  const waterBump = useMemo(() => getWaterBumpTexture(), []);
  useFrame((_, dt) => {
    waterBump.offset.x += dt * 0.035;
    waterBump.offset.y += dt * 0.008;
  });
  return (
    <mesh position={[0, 0.03, -34.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[170, 9.4]} />
      <meshStandardMaterial
        color="#2a8fa8"
        bumpMap={waterBump}
        bumpScale={0.08}
        roughness={0.14}
        metalness={0.35}
      />
    </mesh>
  );
}

export function VillageWorld() {
  const grassSet = useMemo(() => getGrassTextures(), []);
  const roadSet = useMemo(() => getRoadTextures(), []);
  const woodMap = useMemo(() => getWoodTexture('#5e3a1f'), []);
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
      {/* Main Natural Lush Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial
          map={grassSet.map}
          bumpMap={grassSet.bumpMap}
          bumpScale={0.06}
          roughness={0.96}
        />
      </mesh>

      {/* Main East-West Red-Ochre Village Road */}
      <mesh position={[0, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[94, 5.4]} />
        <meshStandardMaterial
          map={roadSet.map}
          bumpMap={roadSet.bumpMap}
          bumpScale={0.05}
          roughness={0.92}
        />
      </mesh>

      {/* Main North-South Road (rotated UVs naturally aligned) */}
      <mesh position={[0, 0.022, -4]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} receiveShadow>
        <planeGeometry args={[82, 5.4]} />
        <meshStandardMaterial
          map={roadSet.map}
          bumpMap={roadSet.bumpMap}
          bumpScale={0.05}
          roughness={0.92}
        />
      </mesh>

      {/* Godavari-inspired Rippling River */}
      <AnimatedRiver />
      {/* Sandy riverbanks raised slightly above grass edge */}
      <mesh position={[0, 0.028, -29.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[170, 2.2]} />
        <meshStandardMaterial color="#c9b086" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.028, -39.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[170, 2.2]} />
        <meshStandardMaterial color="#c9b086" roughness={0.96} />
      </mesh>

      {/* Timber & Stone Arch Bridge with Balusters */}
      <group position={[0, 0, -34.2]}>
        <mesh position={[0, 0.36, 0]} receiveShadow castShadow>
          <boxGeometry args={[6.4, 0.44, 10.8]} />
          <meshStandardMaterial map={woodMap} roughness={0.88} />
        </mesh>
        {[-3.02, 3.02].map((bx, s) => (
          <group key={s} position={[bx, 0, 0]}>
            <mesh position={[0, 1.15, 0]} castShadow>
              <boxGeometry args={[0.24, 0.16, 10.8]} />
              <meshStandardMaterial map={woodMap} roughness={0.86} />
            </mesh>
            {[-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8].map((pz, i) => (
              <mesh key={i} position={[0, 0.84, pz]} castShadow>
                <boxGeometry args={[0.2, 0.65, 0.2]} />
                <meshStandardMaterial color="#8f8370" roughness={0.9} />
              </mesh>
            ))}
          </group>
        ))}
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
