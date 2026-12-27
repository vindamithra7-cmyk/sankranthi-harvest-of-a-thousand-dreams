import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

// Distinct procedural 3D meshes for all 6 Andhra crops across 4 growth stages
export function CropMesh({ cropId, stage, healthColor, seed = 0 }) {
  const groupRef = React.useRef();

  const offsets = useMemo(
    () => [
      [-1.05, -0.8], [0, -0.8], [1.05, -0.8],
      [-1.05, 0.2], [0, 0.2], [1.05, 0.2],
      [-1.05, 1.15], [0, 1.15], [1.05, 1.15],
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const sway = (stage >= 2 ? 0.055 : 0.025) * Math.sin(t * 1.8 + seed);
    groupRef.current.rotation.z = sway;
  });

  const stemTint = healthColor === 'red' ? '#b8823c' : healthColor === 'yellow' ? '#8fb03a' : '#3a9836';

  if (stage === 0) {
    // Seedlings / mound spots
    return (
      <group ref={groupRef}>
        {offsets.map(([ox, oz], i) => (
          <mesh key={i} position={[ox, 0.12, oz]}>
            <sphereGeometry args={[0.11, 7, 7]} />
            <meshStandardMaterial color={cropId === 'groundnut' ? '#a67b4b' : '#7ac143'} />
          </mesh>
        ))}
      </group>
    );
  }

  const heightScale = stage === 1 ? 0.45 : stage === 2 ? 0.78 : 1.12;

  return (
    <group ref={groupRef}>
      {offsets.map(([ox, oz], i) => {
        if (cropId === 'paddy') {
          return (
            <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
              <mesh position={[0, 0.45, 0]} castShadow>
                <cylinderGeometry args={[0.04, 0.07, 0.9, 6]} />
                <meshStandardMaterial color={stage === 3 ? '#d8b03a' : stemTint} />
              </mesh>
              <mesh position={[0.1, 0.52, 0.06]} rotation={[0.3, 0, -0.5]}>
                <cylinderGeometry args={[0.025, 0.05, 0.72, 5]} />
                <meshStandardMaterial color={stage === 3 ? '#eab832' : '#4fa83c'} />
              </mesh>
              <mesh position={[-0.1, 0.48, -0.05]} rotation={[-0.25, 0, 0.48]}>
                <cylinderGeometry args={[0.025, 0.05, 0.72, 5]} />
                <meshStandardMaterial color={stage === 3 ? '#d4a62a' : '#4fa83c'} />
              </mesh>
              {stage === 3 && (
                <mesh position={[0.05, 0.92, 0]} rotation={[0, 0, -0.35]}>
                  <sphereGeometry args={[0.15, 7, 7]} />
                  <meshStandardMaterial color="#facc15" emissive="#ca8a04" emissiveIntensity={0.22} />
                </mesh>
              )}
            </group>
          );
        }

        if (cropId === 'maize') {
          return (
            <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
              <mesh position={[0, 0.65, 0]} castShadow>
                <cylinderGeometry args={[0.05, 0.08, 1.3, 6]} />
                <meshStandardMaterial color={stemTint} />
              </mesh>
              <mesh position={[0.18, 0.7, 0]} rotation={[0, 0, -0.7]}>
                <boxGeometry args={[0.08, 0.42, 0.14]} />
                <meshStandardMaterial color="#459436" />
              </mesh>
              <mesh position={[-0.18, 0.85, 0]} rotation={[0, 0, 0.7]}>
                <boxGeometry args={[0.08, 0.42, 0.14]} />
                <meshStandardMaterial color="#459436" />
              </mesh>
              {stage >= 2 && (
                <mesh position={[0.12, 0.82, 0.06]} rotation={[0, 0, -0.35]}>
                  <capsuleGeometry args={[0.09, 0.24, 5, 8]} />
                  <meshStandardMaterial
                    color={stage === 3 ? '#f5b82e' : '#c9d959'}
                    emissive={stage === 3 ? '#d97706' : '#000'}
                    emissiveIntensity={stage === 3 ? 0.2 : 0}
                  />
                </mesh>
              )}
            </group>
          );
        }

        if (cropId === 'sugarcane') {
          return (
            <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
              <mesh position={[-0.08, 0.85, 0]} castShadow>
                <cylinderGeometry args={[0.06, 0.075, 1.7, 7]} />
                <meshStandardMaterial color={stage === 3 ? '#86c24a' : '#5e9e38'} />
              </mesh>
              <mesh position={[0.1, 0.78, 0.06]} castShadow>
                <cylinderGeometry args={[0.055, 0.07, 1.56, 7]} />
                <meshStandardMaterial color="#6db23f" />
              </mesh>
              <mesh position={[0, 1.65, 0]} rotation={[0.2, 0, 0.5]}>
                <coneGeometry args={[0.24, 0.52, 5]} />
                <meshStandardMaterial color="#3c8d35" />
              </mesh>
            </group>
          );
        }

        if (cropId === 'groundnut') {
          return (
            <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
              <mesh position={[0, 0.26, 0]} castShadow>
                <dodecahedronGeometry args={[0.32, 0]} />
                <meshStandardMaterial color={stemTint} />
              </mesh>
              {stage === 3 && (
                <>
                  <mesh position={[0.18, 0.12, 0.14]}>
                    <sphereGeometry args={[0.1, 7, 7]} />
                    <meshStandardMaterial color="#c99352" />
                  </mesh>
                  <mesh position={[-0.16, 0.12, -0.1]}>
                    <sphereGeometry args={[0.09, 7, 7]} />
                    <meshStandardMaterial color="#b98142" />
                  </mesh>
                </>
              )}
            </group>
          );
        }

        if (cropId === 'tomato') {
          return (
            <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
              <mesh position={[0, 0.42, 0]} castShadow>
                <dodecahedronGeometry args={[0.3, 0]} />
                <meshStandardMaterial color={stemTint} />
              </mesh>
              {stage >= 2 && (
                <>
                  <mesh position={[0.18, 0.46, 0.18]}>
                    <sphereGeometry args={[0.11, 8, 8]} />
                    <meshStandardMaterial color={stage === 3 ? '#e12d2d' : '#94d14d'} />
                  </mesh>
                  <mesh position={[-0.16, 0.36, 0.15]}>
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshStandardMaterial color={stage === 3 ? '#ef4444' : '#a3d95c'} />
                  </mesh>
                </>
              )}
            </group>
          );
        }

        // Chilli
        return (
          <group key={i} position={[ox, 0.08, oz]} scale={[1, heightScale, 1]}>
            <mesh position={[0, 0.44, 0]} castShadow>
              <dodecahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial color={stemTint} />
            </mesh>
            {stage >= 2 && (
              <>
                <mesh position={[0.15, 0.45, 0.16]} rotation={[0.4, 0, -0.3]}>
                  <coneGeometry args={[0.06, 0.28, 6]} />
                  <meshStandardMaterial color={stage === 3 ? '#dc2626' : '#65a30d'} />
                </mesh>
                <mesh position={[-0.14, 0.38, -0.1]} rotation={[-0.3, 0, 0.4]}>
                  <coneGeometry args={[0.055, 0.24, 6]} />
                  <meshStandardMaterial color={stage === 3 ? '#b91c1c' : '#4d7c0f'} />
                </mesh>
              </>
            )}
          </group>
        );
      })}
    </group>
  );
}
