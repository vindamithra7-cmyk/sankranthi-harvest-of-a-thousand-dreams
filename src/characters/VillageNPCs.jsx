import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { NPC_DATA } from '../data/village';
import { useGameStore } from '../systems/gameStore';

function StylizedVillager({ npc, onClick }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 2.2 + npc.x) * 0.05;
  });

  return (
    <group position={[npc.x, 0, npc.z]} rotation={[0, npc.rotY, 0]} onClick={onClick}>
      <group ref={ref}>
        {/* Legs / Saree / Dhoti */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.34, 0.9, 10]} />
          <meshStandardMaterial color={npc.dhoti} />
        </mesh>
        {/* Upper Torso */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[0.6, 0.68, 0.38]} />
          <meshStandardMaterial color={npc.shirt} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.78, 0]} castShadow>
          <sphereGeometry args={[0.28, 12, 12]} />
          <meshStandardMaterial color={npc.skin} />
        </mesh>
        {/* Turban or Hair */}
        {npc.turban ? (
          <mesh position={[0, 1.98, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.28, 0.19, 12]} />
            <meshStandardMaterial color={npc.turban} />
          </mesh>
        ) : (
          <mesh position={[0, 1.92, -0.06]} castShadow>
            <sphereGeometry args={[0.26, 10, 10]} />
            <meshStandardMaterial color="#231710" />
          </mesh>
        )}
        {/* Friendly floating icon beacon */}
        <mesh position={[0, 2.55, 0]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

// Animated Gangireddu (ceremonial decorated bullock) parading gently around the festival grounds!
function GangiredduParadeUnit({ active }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.28;
    const rx = 18 + Math.cos(t) * 6.5;
    const rz = -11 + Math.sin(t) * 4.5;
    ref.current.position.set(rx, Math.abs(Math.sin(t * 10)) * 0.08, rz);
    ref.current.rotation.y = -t;
  });

  return (
    <group ref={ref} position={[22, 0, -11]}>
      {/* Bull body */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[0.9, 0.85, 1.65]} />
        <meshStandardMaterial color="#f5f0e6" />
      </mesh>
      {/* Colorful Gangireddu ceremonial cloth! */}
      <mesh position={[0, 1.02, -0.05]} castShadow>
        <boxGeometry args={[0.96, 0.62, 1.15]} />
        <meshStandardMaterial color={active ? '#dc2626' : '#ea580c'} />
      </mesh>
      <mesh position={[0, 1.05, -0.05]}>
        <boxGeometry args={[0.98, 0.14, 1.18]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
      {/* Head & Painted Horns */}
      <mesh position={[0, 1.32, 0.95]} castShadow>
        <boxGeometry args={[0.52, 0.5, 0.62]} />
        <meshStandardMaterial color="#f5f0e6" />
      </mesh>
      <mesh position={[-0.25, 1.68, 0.95]} rotation={[0, 0, 0.45]}>
        <coneGeometry args={[0.06, 0.48, 6]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      <mesh position={[0.25, 1.68, 0.95]} rotation={[0, 0, -0.45]}>
        <coneGeometry args={[0.06, 0.48, 6]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>
      {/* Legs */}
      {[[-0.3, 0.45], [0.3, 0.45], [-0.3, -0.55], [0.3, -0.55]].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.35, lz]} castShadow>
          <boxGeometry args={[0.2, 0.7, 0.2]} />
          <meshStandardMaterial color="#e8e0d0" />
        </mesh>
      ))}
    </group>
  );
}

// Farm Cattle (Gowri the cow + colorful rooster)
function FarmAnimals() {
  const cowRef = useRef();
  const roosterRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cowRef.current) cowRef.current.rotation.y = Math.sin(t * 0.5) * 0.25;
    if (roosterRef.current) roosterRef.current.position.y = Math.abs(Math.sin(t * 3.5)) * 0.08;
  });

  return (
    <>
      <group ref={cowRef} position={[-28.5, 0, 26.8]}>
        <mesh position={[0, 0.85, 0]} castShadow>
          <boxGeometry args={[0.85, 0.78, 1.55]} />
          <meshStandardMaterial color="#f7efe1" />
        </mesh>
        <mesh position={[0, 1.25, 0.88]} castShadow>
          <boxGeometry args={[0.48, 0.46, 0.55]} />
          <meshStandardMaterial color="#e3d3bc" />
        </mesh>
        {[[-0.28, 0.45], [0.28, 0.45], [-0.28, -0.48], [0.28, -0.48]].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.32, lz]} castShadow>
            <boxGeometry args={[0.18, 0.65, 0.18]} />
            <meshStandardMaterial color="#efe4d2" />
          </mesh>
        ))}
        {/* Marigold garland */}
        <mesh position={[0, 1.12, 0.68]}>
          <torusGeometry args={[0.26, 0.05, 6, 12]} />
          <meshStandardMaterial color="#f97316" />
        </mesh>
      </group>

      {/* Friendly Showmanship Rooster at Festival Grounds */}
      <group ref={roosterRef} position={[14, 0, -13.5]}>
        <mesh position={[0, 0.4, 0]} castShadow>
          <sphereGeometry args={[0.3, 10, 10]} />
          <meshStandardMaterial color="#d97706" />
        </mesh>
        <mesh position={[0, 0.68, 0.22]} castShadow>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        <mesh position={[0, 0.9, 0.24]}>
          <boxGeometry args={[0.08, 0.16, 0.18]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <mesh position={[0, 0.58, -0.32]} rotation={[0.6, 0, 0]}>
          <coneGeometry args={[0.22, 0.48, 6]} />
          <meshStandardMaterial color="#15803d" />
        </mesh>
      </group>
    </>
  );
}

export function VillageNPCs({ visualStage, gangiredduDone }) {
  const setDialogue = useGameStore((s) => s.setDialogue);

  // Additional joyful villagers appear as the village transforms!
  const crowdCoords = [
    [-4, -2, '#ec4899', '#fde047'],
    [13, -10, '#10b981', '#ffffff'],
    [22, -13, '#8b5cf6', '#fef08a'],
    [16, -15, '#ef4444', '#fed7aa'],
    [6, 2, '#0284c7', '#fef3c7'],
    [24, -10, '#f97316', '#ffffff'],
  ].slice(0, Math.min(6, visualStage * 2));

  return (
    <group>
      {NPC_DATA.map((npc) => (
        <StylizedVillager
          key={npc.id}
          npc={npc}
          onClick={(e) => {
            e.stopPropagation();
            setDialogue({
              npcId: npc.id,
              name: npc.name,
              role: npc.role,
              emoji: npc.emoji,
              text: npc.greeting,
            });
          }}
        />
      ))}

      {crowdCoords.map(([x, z, shirt, dhoti], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.3, 0.9, 8]} />
            <meshStandardMaterial color={dhoti} />
          </mesh>
          <mesh position={[0, 1.12, 0]} castShadow>
            <boxGeometry args={[0.52, 0.62, 0.34]} />
            <meshStandardMaterial color={shirt} />
          </mesh>
          <mesh position={[0, 1.68, 0]} castShadow>
            <sphereGeometry args={[0.25, 10, 10]} />
            <meshStandardMaterial color="#b37444" />
          </mesh>
        </group>
      ))}

      <FarmAnimals />
      {(visualStage >= 2 || gangiredduDone) && <GangiredduParadeUnit active={gangiredduDone} />}
    </group>
  );
}
