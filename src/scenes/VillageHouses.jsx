import React, { useMemo } from 'react';
import { getRoofTileTexture } from '../utils/textures';

function TeluguHouse({ position, rotY = 0, wallColor = '#fff3d6', roofColor = '#b84a2d', trimColor = '#7c2d12', width = 6.8, depth = 5.4 }) {
  const roofTex = useMemo(() => getRoofTileTexture(roofColor), [roofColor]);

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Raised plinth / veranda */}
      <mesh position={[0, 0.25, 0.35]} receiveShadow castShadow>
        <boxGeometry args={[width + 0.8, 0.5, depth + 1.4]} />
        <meshStandardMaterial color="#c99f72" roughness={0.92} />
      </mesh>
      {/* Main plastered walls */}
      <mesh position={[0, 1.9, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[width, 3.0, depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.86} />
      </mesh>
      {/* Traditional painted border band */}
      <mesh position={[0, 0.72, -0.15]}>
        <boxGeometry args={[width + 0.08, 0.45, depth + 0.08]} />
        <meshStandardMaterial color={trimColor} />
      </mesh>
      {/* Wooden veranda pillars */}
      {[-width * 0.4, -width * 0.14, width * 0.14, width * 0.4].map((px, i) => (
        <mesh key={i} position={[px, 1.65, depth / 2 + 0.72]} castShadow>
          <cylinderGeometry args={[0.13, 0.16, 2.4, 8]} />
          <meshStandardMaterial color="#6d3e1e" />
        </mesh>
      ))}
      {/* Sloped terracotta tiled roof */}
      <mesh position={[0, 4.15, -0.15]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[Math.max(width, depth) * 0.82, 2.2, 4]} />
        <meshStandardMaterial map={roofTex} roughness={0.78} />
      </mesh>
      {/* Wooden Door */}
      <mesh position={[0, 1.45, depth / 2 - 0.1]}>
        <boxGeometry args={[1.35, 1.95, 0.15]} />
        <meshStandardMaterial color="#5c3317" />
      </mesh>
      {/* Windows */}
      {[-width * 0.28, width * 0.28].map((wx, i) => (
        <mesh key={i} position={[wx, 2.0, depth / 2 - 0.1]}>
          <boxGeometry args={[0.95, 0.9, 0.14]} />
          <meshStandardMaterial color="#0284c7" roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export function VillageHouses() {
  return (
    <group>
      {/* Grandpa's cozy house overlooking the farm */}
      <TeluguHouse
        position={[-14, 0, 34.8]}
        rotY={Math.PI}
        wallColor="#fff1cc"
        roofColor="#b54424"
        trimColor="#9a3412"
        width={9.4}
        depth={6.0}
      />

      {/* Northwest residential street (Muggu Street) */}
      <TeluguHouse position={[-11, 0, -9.5]} wallColor="#e0f2fe" roofColor="#c2410c" trimColor="#1d4ed8" />
      <TeluguHouse position={[-24, 0, -9.5]} wallColor="#fef3c7" roofColor="#a83d20" trimColor="#b91c1c" />
      <TeluguHouse position={[-11, 0, -21.5]} wallColor="#fce7f3" roofColor="#b45309" trimColor="#be185d" />
      <TeluguHouse position={[-24, 0, -21.5]} wallColor="#dcfce7" roofColor="#9a3412" trimColor="#15803d" />
    </group>
  );
}
