import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getPalmBarkTexture, getWoodTexture } from '../utils/textures';

// Graceful curved Coconut Palm with ringed bark & swaying feathered fronds
function CoconutTree({ position, scale = 1, curveDir = 1 }) {
  const crownRef = useRef();
  const barkMap = useMemo(() => getPalmBarkTexture(), []);

  const trunkGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.32 * curveDir, 2.2, 0.14),
      new THREE.Vector3(0.68 * curveDir, 4.4, 0.25),
      new THREE.Vector3(0.82 * curveDir, 6.4, 0.2),
    ]);
    return new THREE.TubeGeometry(curve, 14, 0.2, 8, false);
  }, [curveDir]);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 1.1 + position[0]) * 0.04;
    crownRef.current.rotation.x = Math.cos(t * 0.8 + position[2]) * 0.03;
  });

  const frondCount = 10;
  return (
    <group position={position} scale={scale}>
      <mesh geometry={trunkGeo} castShadow receiveShadow>
        <meshStandardMaterial map={barkMap} roughness={0.94} />
      </mesh>
      <group ref={crownRef} position={[0.82 * curveDir, 6.3, 0.2]}>
        {Array.from({ length: frondCount }).map((_, i) => {
          const a = (i / frondCount) * Math.PI * 2;
          const droop = i % 2 === 0 ? 0.62 : 0.92;
          return (
            <group key={i} rotation={[0, a, 0]}>
              {/* Main frond rachis */}
              <mesh position={[1.25, -0.22 * droop, 0]} rotation={[0, 0, -droop]} castShadow>
                <boxGeometry args={[2.75, 0.06, 0.1]} />
                <meshStandardMaterial color="#356f2e" roughness={0.85} />
              </mesh>
              {/* Feathered leaf blade */}
              <mesh position={[1.45, -0.32 * droop, 0]} rotation={[0.14, 0, -droop]} castShadow>
                <boxGeometry args={[2.35, 0.04, 0.62]} />
                <meshStandardMaterial color={i % 2 === 0 ? '#2f6d2b' : '#3c8032'} roughness={0.84} />
              </mesh>
              <mesh position={[2.45, -0.92 * droop, 0]} rotation={[0, 0, -(droop + 0.38)]}>
                <coneGeometry args={[0.3, 1.05, 4]} />
                <meshStandardMaterial color="#2a6127" roughness={0.86} />
              </mesh>
            </group>
          );
        })}
        {/* Coconut cluster */}
        {[[0.18, -0.28, 0.12], [-0.18, -0.26, 0.08], [0, -0.32, -0.18]].map(([cx, cy, cz], i) => (
          <mesh key={i} position={[cx, cy, cz]} castShadow>
            <sphereGeometry args={[0.16, 8, 8]} />
            <meshStandardMaterial color={i === 1 ? '#5b8225' : '#4a7022'} roughness={0.78} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Branching realistic Mango Tree with layered sun-dappled foliage
function MangoTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.44, 2.7, 10]} />
        <meshStandardMaterial color="#583c26" roughness={0.95} />
      </mesh>
      {/* Forked branches */}
      <mesh position={[0.45, 2.6, 0.2]} rotation={[0.25, 0, -0.45]} castShadow>
        <cylinderGeometry args={[0.1, 0.18, 1.6, 8]} />
        <meshStandardMaterial color="#583c26" roughness={0.95} />
      </mesh>
      <mesh position={[-0.4, 2.55, -0.2]} rotation={[-0.2, 0, 0.48]} castShadow>
        <cylinderGeometry args={[0.1, 0.18, 1.5, 8]} />
        <meshStandardMaterial color="#583c26" roughness={0.95} />
      </mesh>
      {/* Multi-layered canopy clusters */}
      {[
        [0, 3.65, 0, 1.95, '#2b5e2a'],
        [1.15, 3.25, 0.72, 1.35, '#357031'],
        [-1.08, 3.4, -0.58, 1.3, '#275726'],
        [0.45, 4.35, -0.55, 1.28, '#3f7c36'],
        [-0.55, 3.15, 0.95, 1.15, '#316a2e'],
      ].map(([x, y, z, r, c], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={c} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

// Detailed classic Indian roadster bicycle (spoked wheels, frame, saddle, basket!)
function VillageBicycle({ position, rotY = 0, frameColor = '#1d4d3e' }) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Rear & front spoked wheels */}
      {[-0.62, 0.62].map((wx, i) => (
        <group key={i} position={[wx, 0.42, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.38, 0.036, 8, 20]} />
            <meshStandardMaterial color="#1f2326" roughness={0.88} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.34, 0.015, 6, 20]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
          </mesh>
          {[0, 1, 2, 3].map((s) => (
            <mesh key={s} rotation={[0, 0, (s / 4) * Math.PI]}>
              <boxGeometry args={[0.68, 0.012, 0.012]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Classic steel diamond frame */}
      <mesh position={[0, 0.86, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.72, 6]} />
        <meshStandardMaterial color={frameColor} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-0.25, 0.68, 0]} rotation={[0, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.024, 0.024, 0.56, 6]} />
        <meshStandardMaterial color={frameColor} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0.45, 0.66, 0]} rotation={[0, 0, -0.34]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.68, 6]} />
        <meshStandardMaterial color={frameColor} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Leather saddle */}
      <mesh position={[-0.36, 0.96, 0]} castShadow>
        <boxGeometry args={[0.24, 0.07, 0.16]} />
        <meshStandardMaterial color="#593218" roughness={0.78} />
      </mesh>
      {/* Curved chrome handlebars */}
      <mesh position={[0.42, 1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.54, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Woven front basket with marigold */}
      <mesh position={[0.58, 0.94, 0]} castShadow>
        <boxGeometry args={[0.24, 0.22, 0.28]} />
        <meshStandardMaterial color="#9e7442" roughness={0.92} />
      </mesh>
      {/* Rear steel carrier */}
      <mesh position={[-0.64, 0.84, 0]}>
        <boxGeometry args={[0.46, 0.04, 0.22]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

// Authentic wooden Andhra bullock cart with iron-rimmed spoked wheels & yoke
function BullockCart({ position, rotY = 0 }) {
  const woodMap = useMemo(() => getWoodTexture('#6b4222'), []);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.85, 0.2, 3.3]} />
        <meshStandardMaterial map={woodMap} roughness={0.9} />
      </mesh>
      {/* Side wooden slatted rails */}
      {[-0.86, 0.86].map((rx, i) => (
        <group key={i} position={[rx, 1.38, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.1, 0.1, 3.25]} />
            <meshStandardMaterial map={woodMap} roughness={0.9} />
          </mesh>
          {[-1.3, -0.45, 0.45, 1.3].map((pz, j) => (
            <mesh key={j} position={[0, -0.04, pz]} castShadow>
              <boxGeometry args={[0.1, 0.56, 0.1]} />
              <meshStandardMaterial map={woodMap} roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Pull shaft & yoke */}
      <mesh position={[0, 0.92, 2.3]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.14, 0.14, 1.9]} />
        <meshStandardMaterial map={woodMap} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.84, 3.2]} castShadow>
        <boxGeometry args={[1.7, 0.12, 0.12]} />
        <meshStandardMaterial map={woodMap} roughness={0.9} />
      </mesh>
      {/* Spoked iron-rimmed wheels */}
      {[-1.08, 1.08].map((wx, i) => (
        <group key={i} position={[wx, 0.86, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.8, 0.085, 8, 22]} />
            <meshStandardMaterial color="#4a2c14" roughness={0.88} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.84, 0.02, 6, 22]} />
            <meshStandardMaterial color="#374151" metalness={0.7} roughness={0.4} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((sp) => (
            <mesh key={sp} rotation={[0, 0, (sp / 6) * Math.PI]}>
              <boxGeometry args={[1.55, 0.06, 0.06]} />
              <meshStandardMaterial map={woodMap} roughness={0.9} />
            </mesh>
          ))}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.28, 10]} />
            <meshStandardMaterial color="#3b2312" />
          </mesh>
        </group>
      ))}
      {/* Rounded golden hay bales */}
      <mesh position={[0, 1.48, -0.25]} castShadow>
        <boxGeometry args={[1.5, 0.72, 2.25]} />
        <meshStandardMaterial color="#cba03e" roughness={0.98} />
      </mesh>
    </group>
  );
}

export function EnvironmentProps({ visualStage }) {
  const coconuts = useMemo(
    () => [
      [-37, 0, 6, 1.12, 1], [-38, 0, 18, 0.96, -1], [-36, 0, 30, 1.18, 1],
      [-35, 0, -10, 1.06, 1], [-35, 0, -24, 1.12, -1],
      [-26, 0, -40, 1.22, 1], [-14, 0, -41, 1.08, -1], [14, 0, -41, 1.16, 1], [28, 0, -40, 1.08, -1],
      [40, 0, -16, 1.12, -1], [40, 0, 6, 1.02, 1], [40, 0, 22, 1.18, -1], [34, 0, 34, 1.04, 1],
      [-4, 0, 36, 0.96, -1], [8, 0, 36, 1.06, 1],
    ],
    []
  );

  const mangoes = useMemo(
    () => [
      [-2, 0, -22, 1.08], [-34, 0, 0, 1.12], [37, 0, -2, 0.95],
      [35, 0, 24, 1.08], [-26, 0, 36, 1.12], [4, 0, -24, 0.98],
    ],
    []
  );

  return (
    <group>
      {coconuts.map(([x, y, z, s, d], i) => (
        <CoconutTree key={`c${i}`} position={[x, y, z]} scale={s} curveDir={d} />
      ))}
      {mangoes.map(([x, y, z, s], i) => (
        <MangoTree key={`m${i}`} position={[x, y, z]} scale={s} />
      ))}

      {/* Classic Indian roadster bicycles parked around the village */}
      <VillageBicycle position={[-9.2, 0, 7.2]} rotY={0.35} frameColor="#165a44" />
      <VillageBicycle position={[-8.4, 0, -5.8]} rotY={-0.6} frameColor="#7f1d1d" />
      <VillageBicycle position={[28.4, 0, 10.6]} rotY={1.1} frameColor="#1e3a5f" />

      {/* Authentic bullock carts */}
      <BullockCart position={[-5.2, 0, 12.2]} rotY={0.18} />
      <BullockCart position={[8.2, 0, 8.2]} rotY={-1.3} />

      {/* Lush Sugarcane groves along farm path */}
      {[-3, -2, -1, 0].map((zOff, i) => (
        <group key={`sc${i}`} position={[-33.5, 0, 14.5 + zOff * 1.45]}>
          {[0, 0.42, 0.85].map((ox, j) => (
            <group key={j} position={[ox, 0, (j % 2) * 0.28]}>
              <mesh position={[0, 1.35, 0]} castShadow>
                <cylinderGeometry args={[0.065, 0.085, 2.7, 7]} />
                <meshStandardMaterial color={j % 2 === 0 ? '#5c9134' : '#6ca33b'} roughness={0.82} />
              </mesh>
              <mesh position={[0.18, 2.65, 0]} rotation={[0.2, 0, -0.55]}>
                <boxGeometry args={[0.08, 0.95, 0.14]} />
                <meshStandardMaterial color="#3c7a2d" roughness={0.85} />
              </mesh>
              <mesh position={[-0.18, 2.55, 0]} rotation={[-0.15, 0, 0.55]}>
                <boxGeometry args={[0.08, 0.9, 0.14]} />
                <meshStandardMaterial color="#356e28" roughness={0.85} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Distant golden/green paddy fields across the Godavari river */}
      {[-28, -14, 14, 28].map((px, i) => (
        <mesh key={`np${i}`} position={[px, 0.04, -46.2]} receiveShadow>
          <boxGeometry args={[12.4, 0.08, 9.6]} />
          <meshStandardMaterial color={visualStage >= 2 ? '#c69d33' : '#628a3d'} roughness={0.95} />
        </mesh>
      ))}

      {/* Rolling atmospheric green hills framing the far horizon */}
      {[
        [-58, -8, -88, 36, 18, 22, '#496a39'],
        [-12, -10, -96, 44, 22, 24, '#3e5e32'],
        [44, -9, -86, 40, 20, 24, '#466838'],
        [86, -8, -32, 26, 16, 42, '#4c6e3b'],
        [-88, -8, -18, 28, 17, 46, '#486839'],
      ].map(([x, y, z, sx, sy, sz, c], i) => (
        <mesh key={`hill${i}`} position={[x, y, z]} scale={[sx, sy, sz]}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color={c} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}
