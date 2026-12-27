import React, { useMemo } from 'react';
import { getRoofTileTextures, getPlasterTexture, getWoodTexture, getStoneTexture } from '../utils/textures';

function TeluguHouse({
  position,
  rotY = 0,
  wallColor = '#efe4cc',
  roofColor = '#9b3d22',
  trimColor = '#7a2c1c',
  width = 6.8,
  depth = 5.4,
}) {
  const roofSet = useMemo(() => getRoofTileTextures(roofColor), [roofColor]);
  const plasterMap = useMemo(() => getPlasterTexture(wallColor), [wallColor]);
  const teakMap = useMemo(() => getWoodTexture('#5a351c'), []);
  const stoneSet = useMemo(() => getStoneTexture('#b4a488'), []);

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Raised dressed-stone plinth / traditional arugu veranda */}
      <mesh position={[0, 0.28, 0.45]} receiveShadow castShadow>
        <boxGeometry args={[width + 1.0, 0.56, depth + 1.7]} />
        <meshStandardMaterial map={stoneSet.map} bumpMap={stoneSet.bumpMap} bumpScale={0.04} roughness={0.92} />
      </mesh>
      {/* Front stone entry steps */}
      <mesh position={[0, 0.14, depth / 2 + 1.52]} receiveShadow castShadow>
        <boxGeometry args={[2.1, 0.28, 0.55]} />
        <meshStandardMaterial color="#a8987c" roughness={0.92} />
      </mesh>

      {/* Main lime-plastered masonry walls */}
      <mesh position={[0, 2.02, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[width, 3.0, depth]} />
        <meshStandardMaterial map={plasterMap} roughness={0.9} />
      </mesh>
      {/* Traditional painted dado border band */}
      <mesh position={[0, 0.82, -0.15]}>
        <boxGeometry args={[width + 0.06, 0.52, depth + 0.06]} />
        <meshStandardMaterial color={trimColor} roughness={0.86} />
      </mesh>
      {/* Decorative upper cornice */}
      <mesh position={[0, 3.45, -0.15]}>
        <boxGeometry args={[width + 0.22, 0.18, depth + 0.22]} />
        <meshStandardMaterial color="#e6d6b8" roughness={0.86} />
      </mesh>

      {/* Turned teak veranda pillars with stone bases & capitals */}
      {[-width * 0.42, -width * 0.15, width * 0.15, width * 0.42].map((px, i) => (
        <group key={i} position={[px, 0.56, depth / 2 + 0.95]}>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.34, 0.28, 0.34]} />
            <meshStandardMaterial color="#9e8f75" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.38, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.125, 2.28, 12]} />
            <meshStandardMaterial map={teakMap} roughness={0.78} />
          </mesh>
          <mesh position={[0, 2.52, 0]} castShadow>
            <boxGeometry args={[0.36, 0.18, 0.3]} />
            <meshStandardMaterial map={teakMap} roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* Veranda front wooden beam */}
      <mesh position={[0, 3.22, depth / 2 + 0.95]} castShadow>
        <boxGeometry args={[width + 0.6, 0.22, 0.24]} />
        <meshStandardMaterial map={teakMap} roughness={0.82} />
      </mesh>

      {/* Deep overhanging Mangalore terracotta hipped roof */}
      <mesh position={[0, 4.48, -0.15]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
        <coneGeometry args={[Math.max(width, depth) * 0.88, 2.25, 4]} />
        <meshStandardMaterial
          map={roofSet.map}
          bumpMap={roofSet.bumpMap}
          bumpScale={0.07}
          roughness={0.82}
        />
      </mesh>
      {/* Lower veranda lean-to awning roof (width matched cleanly inside main eaves) */}
      <mesh position={[0, 3.16, depth / 2 + 0.65]} rotation={[0.26, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.72, 0.14, 1.48]} />
        <meshStandardMaterial
          map={roofSet.map}
          bumpMap={roofSet.bumpMap}
          bumpScale={0.06}
          roughness={0.82}
        />
      </mesh>
      {/* Roof crest finial */}
      <mesh position={[0, 5.68, -0.15]}>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#b45309" roughness={0.55} />
      </mesh>

      {/* Recessed paneled teak double door with frame & brass knockers */}
      <group position={[0, 1.52, depth / 2 - 0.14]}>
        <mesh>
          <boxGeometry args={[1.62, 2.18, 0.18]} />
          <meshStandardMaterial color="#422411" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.03, 0.05]}>
          <boxGeometry args={[1.38, 1.98, 0.12]} />
          <meshStandardMaterial map={teakMap} roughness={0.72} />
        </mesh>
        <mesh position={[-0.14, -0.05, 0.13]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#d49b27" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0.14, -0.05, 0.13]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#d49b27" metalness={0.75} roughness={0.28} />
        </mesh>
      </group>

      {/* Teak-framed windows with dark glass & wooden shutters */}
      {[-width * 0.29, width * 0.29].map((wx, i) => (
        <group key={i} position={[wx, 2.08, depth / 2 - 0.13]}>
          <mesh>
            <boxGeometry args={[1.08, 1.05, 0.14]} />
            <meshStandardMaterial map={teakMap} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.84, 0.82, 0.1]} />
            <meshStandardMaterial color="#1f313b" roughness={0.22} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.095]}>
            <boxGeometry args={[0.06, 0.82, 0.03]} />
            <meshStandardMaterial color="#422411" />
          </mesh>
        </group>
      ))}

      {/* Veranda terracotta water pot & small Tulsi planter */}
      <mesh position={[width * 0.34, 0.78, depth / 2 + 0.45]} castShadow>
        <sphereGeometry args={[0.24, 12, 10]} />
        <meshStandardMaterial color="#b45a33" roughness={0.88} />
      </mesh>
      <group position={[-width * 0.38, 0.56, depth / 2 + 0.5]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <boxGeometry args={[0.52, 0.48, 0.52]} />
          <meshStandardMaterial color="#c99364" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.58, 0]}>
          <dodecahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#3c7a38" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
}

export function VillageHouses() {
  return (
    <group>
      {/* Grandpa's heritage tiled home overlooking the farm */}
      <TeluguHouse
        position={[-14, 0, 34.8]}
        rotY={Math.PI}
        wallColor="#f2e6cb"
        roofColor="#96391f"
        trimColor="#7c2d12"
        width={9.4}
        depth={6.0}
      />

      {/* Northwest residential street (authentic muted lime-wash palettes) */}
      <TeluguHouse position={[-11, 0, -9.5]} wallColor="#d5e4e8" roofColor="#9e3e22" trimColor="#1e4976" />
      <TeluguHouse position={[-24, 0, -9.5]} wallColor="#f3e7c4" roofColor="#8f361c" trimColor="#8e281d" />
      <TeluguHouse position={[-11, 0, -21.5]} wallColor="#eedad6" roofColor="#a14122" trimColor="#8a2a47" />
      <TeluguHouse position={[-24, 0, -21.5]} wallColor="#dce6d4" roofColor="#87341b" trimColor="#225d36" />
    </group>
  );
}
