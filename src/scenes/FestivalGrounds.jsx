import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../systems/gameStore';

export function FestivalGrounds({ bhogiDone }) {
  const flameRef = useRef();
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  useFrame(({ clock }) => {
    if (!flameRef.current) return;
    const t = clock.getElapsedTime();
    flameRef.current.scale.set(
      1 + Math.sin(t * 7) * 0.12,
      1 + Math.cos(t * 9) * 0.16,
      1 + Math.sin(t * 6) * 0.12
    );
  });

  return (
    <group>
      {/* Festival Grounds Plaza */}
      <mesh position={[18, 0.02, -13]} receiveShadow>
        <boxGeometry args={[26, 0.04, 24]} />
        <meshStandardMaterial color="#e6cfa4" roughness={0.9} />
      </mesh>

      {/* Sri Rama Temple with Tiered Golden Gopuram */}
      <group
        position={[26, 0, -22.2]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('festival');
        }}
      >
        <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 3.6, 4.8]} />
          <meshStandardMaterial color="#fde68a" />
        </mesh>
        {/* Red-white traditional vertical stripes accent */}
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[6.3, 0.9, 4.9]} />
          <meshStandardMaterial color="#c81e3a" />
        </mesh>
        {/* Tier 1 */}
        <mesh position={[0, 4.3, 0]} castShadow>
          <boxGeometry args={[5.2, 1.4, 3.8]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        {/* Tier 2 */}
        <mesh position={[0, 5.65, 0]} castShadow>
          <boxGeometry args={[3.9, 1.3, 2.8]} />
          <meshStandardMaterial color="#ea580c" />
        </mesh>
        {/* Tier 3 */}
        <mesh position={[0, 6.8, 0]} castShadow>
          <boxGeometry args={[2.6, 1.0, 2.0]} />
          <meshStandardMaterial color="#eab308" />
        </mesh>
        {/* Kalasham finials */}
        {[-0.7, 0, 0.7].map((kx, i) => (
          <mesh key={i} position={[kx, 7.65, 0]} castShadow>
            <coneGeometry args={[0.24, 0.75, 8]} />
            <meshStandardMaterial color="#fde047" metalness={0.75} roughness={0.2} />
          </mesh>
        ))}
        {/* Entrance Doorway */}
        <mesh position={[0, 1.35, 2.45]}>
          <boxGeometry args={[1.6, 2.4, 0.15]} />
          <meshStandardMaterial color="#5c2808" />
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
        <mesh position={[0, 0.25, 0]} receiveShadow>
          <cylinderGeometry args={[4.4, 4.7, 0.5, 16]} />
          <meshStandardMaterial color="#f3d5a5" />
        </mesh>
        {/* 4 Mandapam Corner Pillars */}
        {[[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([px, pz], i) => (
          <mesh key={i} position={[px, 2.1, pz]} castShadow>
            <cylinderGeometry args={[0.22, 0.26, 3.8, 10]} />
            <meshStandardMaterial color="#b45309" />
          </mesh>
        ))}
        {/* Colorful canopy */}
        <mesh position={[0, 4.2, 0]} castShadow>
          <coneGeometry args={[4.6, 1.6, 8]} />
          <meshStandardMaterial color="#c81e3a" />
        </mesh>
      </group>

      {/* Bhogi Ceremonial Courtyard & Safe Bonfire */}
      <group
        position={[10, 0, -7.5]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('bhogi');
        }}
      >
        {/* Stone safety ring */}
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <torusGeometry args={[1.6, 0.28, 8, 16]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
        {/* Firewood logs */}
        <mesh position={[0, 0.45, 0]} rotation={[0.4, 0.4, 0.5]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 1.9, 6]} />
          <meshStandardMaterial color="#6b3e1f" />
        </mesh>
        <mesh position={[0, 0.45, 0]} rotation={[-0.4, 1.1, -0.5]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 1.9, 6]} />
          <meshStandardMaterial color="#593218" />
        </mesh>
        {/* Animated ceremonial flame (glows bright after Bhogi activity!) */}
        <group ref={flameRef} position={[0, 0.75, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <coneGeometry args={[0.72, bhogiDone ? 2.1 : 1.15, 7]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#ea580c"
              emissiveIntensity={bhogiDone ? 1.5 : 0.75}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <coneGeometry args={[0.38, bhogiDone ? 1.4 : 0.75, 6]} />
            <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={1.8} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
