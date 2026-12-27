import React, { useMemo } from 'react';

function CoconutTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.8, 0]} rotation={[0.06, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.2, 0.38, 5.8, 7]} />
        <meshStandardMaterial color="#8b5e34" roughness={0.95} />
      </mesh>
      <group position={[0.25, 5.6, 0.18]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.1, -0.1, Math.sin(a) * 1.1]}
              rotation={[0.45 * Math.sin(a), -a, 0.55]}
              castShadow
            >
              <coneGeometry args={[0.55, 2.5, 4]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#2e8b43' : '#409e4b'} />
            </mesh>
          );
        })}
        {/* Coconuts */}
        <mesh position={[0.22, -0.35, 0]}>
          <sphereGeometry args={[0.22, 6, 6]} />
          <meshStandardMaterial color="#65a30d" />
        </mesh>
        <mesh position={[-0.2, -0.35, 0.15]}>
          <sphereGeometry args={[0.22, 6, 6]} />
          <meshStandardMaterial color="#4d7c0f" />
        </mesh>
      </group>
    </group>
  );
}

function MangoTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.42, 2.8, 8]} />
        <meshStandardMaterial color="#6d4423" />
      </mesh>
      <mesh position={[0, 3.2, 0]} castShadow>
        <dodecahedronGeometry args={[2.0, 1]} />
        <meshStandardMaterial color="#2c7a38" roughness={0.85} />
      </mesh>
      <mesh position={[1.1, 2.9, 0.7]} castShadow>
        <dodecahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial color="#3d9946" />
      </mesh>
      <mesh position={[-0.9, 3.4, -0.6]} castShadow>
        <dodecahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial color="#348c3e" />
      </mesh>
    </group>
  );
}

function BullockCart({ position, rotY = 0 }) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Wooden bed */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[1.8, 0.25, 3.4]} />
        <meshStandardMaterial color="#7a4c25" />
      </mesh>
      {/* Side rails */}
      <mesh position={[-0.86, 1.45, 0]} castShadow>
        <boxGeometry args={[0.14, 0.65, 3.3]} />
        <meshStandardMaterial color="#9c6334" />
      </mesh>
      <mesh position={[0.86, 1.45, 0]} castShadow>
        <boxGeometry args={[0.14, 0.65, 3.3]} />
        <meshStandardMaterial color="#9c6334" />
      </mesh>
      {/* Spoked wheels */}
      {[-1.08, 1.08].map((wx, i) => (
        <mesh key={i} position={[wx, 0.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.82, 0.1, 7, 14]} />
          <meshStandardMaterial color="#593216" />
        </mesh>
      ))}
      {/* Golden hay load */}
      <mesh position={[0, 1.55, -0.2]} castShadow>
        <boxGeometry args={[1.45, 0.8, 2.2]} />
        <meshStandardMaterial color="#e0b043" />
      </mesh>
    </group>
  );
}

export function EnvironmentProps({ visualStage }) {
  const coconuts = useMemo(
    () => [
      [-37, 0, 6, 1.1], [-38, 0, 18, 0.95], [-36, 0, 30, 1.15],
      [-35, 0, -10, 1.05], [-35, 0, -24, 1.1],
      [-26, 0, -40, 1.2], [-14, 0, -41, 1.05], [14, 0, -41, 1.15], [28, 0, -40, 1.05],
      [40, 0, -16, 1.1], [40, 0, 6, 1.0], [40, 0, 22, 1.15], [34, 0, 34, 1.0],
      [-4, 0, 36, 0.95], [8, 0, 36, 1.05],
    ],
    []
  );

  const mangoes = useMemo(
    () => [
      [-2, 0, -22, 1.05], [-34, 0, 0, 1.1], [37, 0, -2, 0.92],
      [35, 0, 24, 1.05], [-26, 0, 36, 1.1], [4, 0, -24, 0.95],
    ],
    []
  );

  return (
    <group>
      {coconuts.map(([x, y, z, s], i) => (
        <CoconutTree key={`c${i}`} position={[x, y, z]} scale={s} />
      ))}
      {mangoes.map(([x, y, z, s], i) => (
        <MangoTree key={`m${i}`} position={[x, y, z]} scale={s} />
      ))}

      {/* Bullock carts adding authentic Andhra charm */}
      <BullockCart position={[-5.2, 0, 12.2]} rotY={0.18} />
      <BullockCart position={[8.2, 0, 8.2]} rotY={-1.3} />

      {/* Lush Sugarcane border patches along paths */}
      {[-3, -2, -1].map((zOff, i) => (
        <group key={`sc${i}`} position={[-33.5, 0, 14 + zOff * 1.4]}>
          {[0, 0.45, 0.9].map((ox, j) => (
            <mesh key={j} position={[ox, 1.25, 0]} castShadow>
              <cylinderGeometry args={[0.08, 0.1, 2.5, 6]} />
              <meshStandardMaterial color="#67b33e" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Distant surrounding golden paddy fields across the river! */}
      {[-28, -14, 14, 28].map((px, i) => (
        <mesh key={`np${i}`} position={[px, 0.04, -44]} receiveShadow>
          <boxGeometry args={[12, 0.08, 9]} />
          <meshStandardMaterial color={visualStage >= 2 ? '#d8b038' : '#7ea84a'} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}
