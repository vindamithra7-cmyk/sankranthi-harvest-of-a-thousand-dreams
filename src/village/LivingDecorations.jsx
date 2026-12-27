import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { getMugguTexture } from '../utils/textures';

function FlyingKite({ origin, color, accent, phase }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + phase;
    ref.current.position.set(
      origin[0] + Math.sin(t * 0.7) * 3.2,
      origin[1] + Math.sin(t * 1.1) * 1.4,
      origin[2] + Math.cos(t * 0.55) * 2.5
    );
    ref.current.rotation.z = Math.sin(t * 1.9) * 0.25;
  });

  return (
    <group ref={ref} position={origin}>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.15, 1.15, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0, -1.0, 0]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.22, 0.65, 3]} />
        <meshStandardMaterial color={accent} />
      </mesh>
    </group>
  );
}

function Garland({ start, end, color = '#f97316' }) {
  const beads = useMemo(() => {
    const arr = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const x = start[0] + (end[0] - start[0]) * f;
      const z = start[2] + (end[2] - start[2]) * f;
      const sag = Math.sin(f * Math.PI) * 0.7;
      const y = start[1] + (end[1] - start[1]) * f - sag;
      arr.push([x, y, z, i]);
    }
    return arr;
  }, [start, end]);

  return (
    <group>
      {beads.map(([x, y, z, i]) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.17, 7, 7]} />
          <meshStandardMaterial color={i % 2 === 0 ? color : '#facc15'} />
        </mesh>
      ))}
    </group>
  );
}

export function LivingDecorations({ decorations, visualStage, isEnding }) {
  const mugguTex0 = useMemo(() => getMugguTexture(0), []);
  const mugguTex1 = useMemo(() => getMugguTexture(1), []);
  const mugguTex2 = useMemo(() => getMugguTexture(2), []);

  const showToranams = decorations.includes('mango_toranams') || visualStage >= 2 || isEnding;
  const showMuggulu = decorations.includes('street_muggulu') || visualStage >= 1 || isEnding;
  const showDiyas = decorations.includes('diya_lamps') || visualStage >= 2 || isEnding;
  const showFlags = decorations.includes('festival_flags') || visualStage >= 3 || isEnding;
  const showKites = decorations.includes('kite_swarm') || visualStage >= 2 || isEnding;
  const showGrandArch = decorations.includes('grand_mandapam') || visualStage >= 4 || isEnding;

  const petalsRef = useRef();
  const petalCoords = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        x: (Math.random() - 0.5) * 44 + 8,
        y: 2 + Math.random() * 14,
        z: (Math.random() - 0.5) * 38 - 6,
        s: 0.4 + Math.random() * 0.7,
        c: ['#f97316', '#facc15', '#ec4899', '#ef4444'][Math.floor(Math.random() * 4)],
      })),
    []
  );

  useFrame((_, dt) => {
    if (!petalsRef.current || !isEnding) return;
    petalsRef.current.children.forEach((child, idx) => {
      child.position.y -= dt * (1.2 + (idx % 4) * 0.3);
      child.rotation.x += dt * 1.4;
      child.rotation.z += dt * 1.1;
      if (child.position.y < 0.2) child.position.y = 14;
    });
  });

  return (
    <group>
      {/* Muggulu outside houses & festival square */}
      {showMuggulu && (
        <group>
          <mesh position={[-11, 0.04, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.4, 3.4]} />
            <meshBasicMaterial map={mugguTex0} transparent />
          </mesh>
          <mesh position={[-24, 0.04, -4.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.0, 3.0]} />
            <meshBasicMaterial map={mugguTex1} transparent />
          </mesh>
          <mesh position={[-14, 0.04, 29.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.2, 3.2]} />
            <meshBasicMaterial map={mugguTex2} transparent />
          </mesh>
          <mesh position={[18, 0.05, -11]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[5.5, 5.5]} />
            <meshBasicMaterial map={mugguTex2} transparent />
          </mesh>
        </group>
      )}

      {/* Mango leaf & marigold toranams */}
      {showToranams && (
        <group>
          <Garland start={[-18.8, 3.6, 7.6]} end={[-13.2, 3.6, 7.6]} />
          <Garland start={[12, 4.2, 13]} end={[22, 4.2, 13]} color="#ea580c" />
          <Garland start={[-14.5, 3.8, -5.8]} end={[-7.5, 3.8, -5.8]} color="#16a34a" />
          <Garland start={[14, 4.8, -11]} end={[22, 4.8, -11]} color="#dc2626" />
          <Garland start={[22.5, 4.8, -19.2]} end={[29.5, 4.8, -19.2]} color="#f97316" />
        </group>
      )}

      {/* Glowing clay diyas along temple road */}
      {showDiyas && (
        <group>
          {[-2, 3, 8, 13, 18, 23].map((x, i) => (
            <group key={i} position={[x, 0, 1.1]}>
              <mesh position={[0, 0.12, 0]}>
                <cylinderGeometry args={[0.16, 0.12, 0.14, 8]} />
                <meshStandardMaterial color="#b45309" />
              </mesh>
              <mesh position={[0, 0.28, 0]}>
                <coneGeometry args={[0.09, 0.24, 6]} />
                <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={1.6} />
              </mesh>
            </group>
          ))}
          {[14, 17, 20, 23].map((x, i) => (
            <group key={`t${i}`} position={[x, 0, -16]}>
              <mesh position={[0, 0.12, 0]}>
                <cylinderGeometry args={[0.18, 0.13, 0.14, 8]} />
                <meshStandardMaterial color="#c2410c" />
              </mesh>
              <mesh position={[0, 0.3, 0]}>
                <coneGeometry args={[0.1, 0.26, 6]} />
                <meshStandardMaterial color="#fef08a" emissive="#f97316" emissiveIntensity={1.7} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Bunting & Festival Flags */}
      {showFlags && (
        <group>
          {[-6, -2, 2, 6, 10, 14, 18, 22].map((x, i) => (
            <mesh key={i} position={[x, 5.2, 4]} rotation={[0, 0, Math.PI]}>
              <coneGeometry args={[0.45, 0.9, 3]} />
              <meshStandardMaterial
                color={['#ef4444', '#facc15', '#10b981', '#0ea5e9', '#ec4899'][i % 5]}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Soaring Kites in the Village Sky */}
      <FlyingKite origin={[28, 12, -8]} color="#0ea5e9" accent="#facc15" phase={0} />
      {showKites && (
        <>
          <FlyingKite origin={[18, 15, -14]} color="#ea580c" accent="#fde047" phase={1.8} />
          <FlyingKite origin={[-8, 13, -10]} color="#ec4899" accent="#4ade80" phase={3.2} />
          <FlyingKite origin={[6, 16, 4]} color="#eab308" accent="#dc2626" phase={4.7} />
          <FlyingKite origin={[32, 14, 2]} color="#8b5cf6" accent="#fbbf24" phase={2.1} />
        </>
      )}

      {/* Grand Temple Mandapam Arch */}
      {showGrandArch && (
        <group position={[18, 0, -5.2]}>
          <mesh position={[-3.2, 2.8, 0]} castShadow>
            <boxGeometry args={[0.45, 5.6, 0.45]} />
            <meshStandardMaterial color="#b45309" />
          </mesh>
          <mesh position={[3.2, 2.8, 0]} castShadow>
            <boxGeometry args={[0.45, 5.6, 0.45]} />
            <meshStandardMaterial color="#b45309" />
          </mesh>
          <mesh position={[0, 5.6, 0]} castShadow>
            <boxGeometry args={[7.2, 0.7, 0.65]} />
            <meshStandardMaterial color="#ea580c" />
          </mesh>
          <mesh position={[0, 6.2, 0]}>
            <torusGeometry args={[1.4, 0.16, 8, 20, Math.PI]} />
            <meshStandardMaterial color="#facc15" emissive="#d97706" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}

      {/* Falling marigold petals during Grand Ending */}
      {isEnding && (
        <group ref={petalsRef}>
          {petalCoords.map((p, i) => (
            <mesh key={i} position={[p.x, p.y, p.z]} scale={p.s}>
              <boxGeometry args={[0.22, 0.08, 0.22]} />
              <meshStandardMaterial color={p.c} emissive={p.c} emissiveIntensity={0.35} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
