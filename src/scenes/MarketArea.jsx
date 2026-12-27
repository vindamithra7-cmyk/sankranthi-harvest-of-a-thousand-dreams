import React from 'react';
import { useGameStore } from '../systems/gameStore';

function MarketStall({ position, rotY = 0, awningColor, produceLevel, onClick }) {
  return (
    <group position={position} rotation={[0, rotY, 0]} onClick={onClick}>
      {/* Wooden counter */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.8, 1.1, 2.1]} />
        <meshStandardMaterial color="#a47148" />
      </mesh>
      {/* Counter legs/poles */}
      {[[-1.75, -0.85], [1.75, -0.85], [-1.75, 0.85], [1.75, 0.85]].map(([px, pz], i) => (
        <mesh key={i} position={[px, 1.8, pz]} castShadow>
          <boxGeometry args={[0.16, 2.6, 0.16]} />
          <meshStandardMaterial color="#6e4322" />
        </mesh>
      ))}
      {/* Colorful sloped awning */}
      <mesh position={[0, 3.1, 0]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[4.4, 0.18, 2.9]} />
        <meshStandardMaterial color={awningColor} />
      </mesh>
      {/* White stripe accent */}
      <mesh position={[0, 3.18, 0]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[1.1, 0.19, 2.92]} />
        <meshStandardMaterial color="#fff8e8" />
      </mesh>
      {/* Produce crates grow fuller as the village prospers! */}
      {produceLevel >= 1 && (
        <mesh position={[-1.0, 1.45, 0]} castShadow>
          <sphereGeometry args={[0.38, 8, 8]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      )}
      {produceLevel >= 2 && (
        <mesh position={[0, 1.48, 0]} castShadow>
          <sphereGeometry args={[0.42, 8, 8]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      )}
      {produceLevel >= 3 && (
        <mesh position={[1.05, 1.46, 0]} castShadow>
          <sphereGeometry args={[0.4, 8, 8]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
      )}
    </group>
  );
}

export function MarketArea({ visualStage }) {
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  return (
    <group>
      {/* Cobblestone Market Square */}
      <mesh position={[17.5, 0.02, 17.8]} receiveShadow>
        <boxGeometry args={[21.5, 0.04, 19.5]} />
        <meshStandardMaterial color="#d8c39e" roughness={0.92} />
      </mesh>

      {/* 4 Interactive Buyer Stalls */}
      <MarketStall
        position={[12, 0, 12.8]}
        awningColor="#ea580c"
        produceLevel={Math.max(1, visualStage)}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[22, 0, 12.8]}
        awningColor="#db2777"
        produceLevel={visualStage}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[12, 0, 23]}
        rotY={Math.PI}
        awningColor="#16a34a"
        produceLevel={visualStage}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[22, 0, 23]}
        rotY={Math.PI}
        awningColor="#0284c7"
        produceLevel={Math.max(1, visualStage)}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />

      {/* Lakshmi's Seed & Tool Shop */}
      <group
        position={[33, 0, 12.2]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('shop');
        }}
      >
        <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.8, 3.6, 5.4]} />
          <meshStandardMaterial color="#fef3c7" />
        </mesh>
        <mesh position={[0, 4.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[4.6, 1.9, 4]} />
          <meshStandardMaterial color="#0f766e" />
        </mesh>
        {/* Shop sign awning */}
        <mesh position={[0, 2.7, 3.2]} rotation={[0.25, 0, 0]} castShadow>
          <boxGeometry args={[5.4, 0.2, 1.8]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
      </group>

      {/* Community Pongal Kitchen Pavilion */}
      <group
        position={[20, 0, 33]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('pongal');
        }}
      >
        <mesh position={[0, 0.18, 0]} receiveShadow>
          <boxGeometry args={[7.2, 0.36, 5.2]} />
          <meshStandardMaterial color="#c49a6c" />
        </mesh>
        {[[-3, -2], [3, -2], [-3, 2], [3, 2]].map(([px, pz], i) => (
          <mesh key={i} position={[px, 1.85, pz]} castShadow>
            <cylinderGeometry args={[0.16, 0.18, 3.4, 8]} />
            <meshStandardMaterial color="#7c2d12" />
          </mesh>
        ))}
        <mesh position={[0, 3.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[5.4, 1.8, 4]} />
          <meshStandardMaterial color="#d97706" />
        </mesh>
        {/* Giant brass Pongal pot centerpiece! */}
        <mesh position={[0, 0.95, 0]} castShadow>
          <sphereGeometry args={[0.82, 14, 14]} />
          <meshStandardMaterial color="#eab308" metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.68, 0]}>
          <sphereGeometry args={[0.58, 12, 10]} />
          <meshStandardMaterial color="#fffbeb" emissive="#fde68a" emissiveIntensity={0.25} />
        </mesh>
      </group>
    </group>
  );
}
