import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../systems/gameStore';
import { getStoneTexture, getWoodTexture } from '../utils/textures';

export function FestivalGrounds({ bhogiDone }) {
  const flameRef = useRef();
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const stoneSet = useMemo(() => getStoneTexture('#d5c6a8'), []);
  const woodMap = useMemo(() => getWoodTexture('#5e371b'), []);

  useFrame(({ clock }) => {
    if (!flameRef.current) return;
    const t = clock.getElapsedTime();
    flameRef.current.scale.set(
      1 + Math.sin(t * 7.5) * 0.1,
      1 + Math.cos(t * 10) * 0.14,
      1 + Math.sin(t * 6.5) * 0.1
    );
  });

  return (
    <group>
      {/* Stone-paved Festival Grounds Plaza */}
      <mesh position={[18, 0.02, -13]} receiveShadow>
        <boxGeometry args={[26, 0.04, 24]} />
        <meshStandardMaterial
          map={stoneSet.map}
          bumpMap={stoneSet.bumpMap}
          bumpScale={0.035}
          roughness={0.92}
        />
      </mesh>

      {/* Authentic Dravidian Sri Rama Temple & Tiered Gopuram */}
      <group
        position={[26, 0, -22.2]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('festival');
        }}
      >
        {/* Sandstone plinth seated cleanly into ground */}
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 0.6, 5.8]} />
          <meshStandardMaterial color="#b4a082" roughness={0.92} />
        </mesh>
        {/* Sanctum walls */}
        <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 3.1, 4.8]} />
          <meshStandardMaterial color="#f2e4c4" roughness={0.86} />
        </mesh>
        {/* Authentic vertical oxblood & white temple stripes */}
        {[-2.4, -1.2, 0, 1.2, 2.4].map((sx, i) => (
          <mesh key={i} position={[sx, 1.25, 2.42]}>
            <boxGeometry args={[0.38, 1.45, 0.06]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#9e1b24' : '#f7efe0'} roughness={0.85} />
          </mesh>
        ))}
        {/* Carved cornice tiers */}
        <mesh position={[0, 3.72, 0]} castShadow>
          <boxGeometry args={[6.55, 0.34, 5.15]} />
          <meshStandardMaterial color="#d8a248" roughness={0.78} />
        </mesh>
        <mesh position={[0, 4.55, 0]} castShadow>
          <boxGeometry args={[5.2, 1.35, 3.8]} />
          <meshStandardMaterial color="#d98926" roughness={0.78} />
        </mesh>
        <mesh position={[0, 5.85, 0]} castShadow>
          <boxGeometry args={[3.9, 1.25, 2.8]} />
          <meshStandardMaterial color="#c45c1e" roughness={0.78} />
        </mesh>
        <mesh position={[0, 6.95, 0]} castShadow>
          <boxGeometry args={[2.6, 0.96, 2.0]} />
          <meshStandardMaterial color="#cf9122" roughness={0.72} />
        </mesh>
        {/* Barrel-vaulted shala top & gleaming brass kalashams */}
        <mesh position={[0, 7.62, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.56, 0.56, 2.2, 12]} />
          <meshStandardMaterial color="#d9a028" roughness={0.5} metalness={0.35} />
        </mesh>
        {[-0.75, 0, 0.75].map((kx, i) => (
          <mesh key={i} position={[kx, 8.42, 0]} castShadow>
            <coneGeometry args={[0.18, 0.58, 10]} />
            <meshStandardMaterial color="#eab308" metalness={0.86} roughness={0.18} />
          </mesh>
        ))}
        {/* Recessed teak temple doors */}
        <mesh position={[0, 1.5, 2.42]}>
          <boxGeometry args={[1.6, 2.45, 0.14]} />
          <meshStandardMaterial map={woodMap} roughness={0.75} />
        </mesh>
      </group>

      {/* Festival Mandapam Platform */}
      <group
        position={[18, 0, -11]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('festival');
        }}
      >
        <mesh position={[0, 0.24, 0]} receiveShadow>
          <cylinderGeometry args={[4.45, 4.75, 0.48, 20]} />
          <meshStandardMaterial
            map={stoneSet.map}
            bumpMap={stoneSet.bumpMap}
            bumpScale={0.04}
            roughness={0.9}
          />
        </mesh>
        {[[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([px, pz], i) => (
          <group key={i} position={[px, 0.48, pz]}>
            <mesh position={[0, 0.18, 0]} castShadow>
              <boxGeometry args={[0.52, 0.36, 0.52]} />
              <meshStandardMaterial color="#b0a084" />
            </mesh>
            <mesh position={[0, 1.9, 0]} castShadow>
              <cylinderGeometry args={[0.18, 0.22, 3.4, 12]} />
              <meshStandardMaterial color="#8f4a21" roughness={0.8} />
            </mesh>
          </group>
        ))}
        {/* Draped ceremonial mandapam canopy */}
        <mesh position={[0, 4.3, 0]} castShadow>
          <coneGeometry args={[4.65, 1.55, 8]} />
          <meshStandardMaterial color="#9c1c2e" roughness={0.82} />
        </mesh>
      </group>

      {/* Bhogi Ceremonial Courtyard & Safe Bonfire with dynamic warm glow */}
      <group
        position={[10, 0, -7.5]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('bhogi');
        }}
      >
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <torusGeometry args={[1.65, 0.26, 10, 20]} />
          <meshStandardMaterial color="#7d786f" roughness={0.94} />
        </mesh>
        {/* Naturally stacked firewood logs */}
        {[0, 0.9, 1.8, 2.7].map((rot, i) => (
          <mesh key={i} position={[0, 0.42, 0]} rotation={[0.45, rot, 0.35]} castShadow>
            <cylinderGeometry args={[0.11, 0.14, 1.95, 8]} />
            <meshStandardMaterial color="#4a2b16" roughness={0.96} />
          </mesh>
        ))}
        <group ref={flameRef} position={[0, 0.72, 0]}>
          <mesh position={[0, 0.48, 0]}>
            <coneGeometry args={[0.68, bhogiDone ? 2.0 : 1.1, 8]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#ea580c"
              emissiveIntensity={bhogiDone ? 1.8 : 0.9}
              transparent
              opacity={0.88}
            />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <coneGeometry args={[0.36, bhogiDone ? 1.35 : 0.72, 7]} />
            <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={2.0} />
          </mesh>
        </group>
        {/* Real dynamic fire illumination on surrounding stones & villagers */}
        <pointLight
          position={[0, 1.8, 0]}
          color="#ff9933"
          intensity={bhogiDone ? 6.5 : 2.8}
          distance={12}
          decay={2}
        />
      </group>
    </group>
  );
}
