import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { NPC_DATA } from '../data/village';
import { useGameStore } from '../systems/gameStore';

// Lifelike proportioned South Indian villager (dhoti/kurta or draped saree with pallu)
function RealisticVillager({ npc, onClick }) {
  const ref = useRef();
  const isFemale = npc.id === 'lakshmi' || npc.id === 'chinni';
  const isChild = npc.id === 'chinni' || npc.id === 'balu';
  const scale = npc.id === 'chinni' ? 0.84 : npc.id === 'balu' ? 0.88 : 1.0;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    // Gentle breathing posture instead of bouncy cartoon hop
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 1.9 + npc.x) * 0.012;
  });

  return (
    <group position={[npc.x, 0, npc.z]} rotation={[0, npc.rotY, 0]} scale={scale} onClick={onClick}>
      <group ref={ref}>
        {/* Lower garment: natural pleated saree or cotton dhoti */}
        {isFemale ? (
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.3, 1.04, 16]} />
            <meshStandardMaterial color={npc.dhoti} roughness={0.82} />
          </mesh>
        ) : (
          <>
            <mesh position={[-0.105, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.105, 0.09, 0.84, 12]} />
              <meshStandardMaterial color={npc.dhoti} roughness={0.88} />
            </mesh>
            <mesh position={[0.105, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.105, 0.09, 0.84, 12]} />
              <meshStandardMaterial color={npc.dhoti} roughness={0.88} />
            </mesh>
            <mesh position={[0, 0.82, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.235, 0.44, 14]} />
              <meshStandardMaterial color={npc.dhoti} roughness={0.88} />
            </mesh>
          </>
        )}
        {/* Gold saree/dhoti hem border */}
        <mesh position={[0, isFemale ? 0.06 : 0.66, 0]}>
          <cylinderGeometry args={[isFemale ? 0.295 : 0.236, isFemale ? 0.3 : 0.24, 0.045, 16]} />
          <meshStandardMaterial color="#d49b27" metalness={0.28} roughness={0.48} />
        </mesh>

        {/* Torso / blouse / kurta */}
        <mesh position={[0, 1.26, 0]} scale={[1.02, 1.0, 0.72]} castShadow>
          <capsuleGeometry args={[0.19, 0.36, 8, 14]} />
          <meshStandardMaterial color={npc.shirt} roughness={0.84} />
        </mesh>

        {/* Saree diagonal pallu drape or Grandfather's shawl */}
        {isFemale && (
          <mesh position={[-0.03, 1.26, 0.14]} rotation={[0.08, 0.05, 0.58]} castShadow>
            <boxGeometry args={[0.16, 0.66, 0.04]} />
            <meshStandardMaterial color={npc.dhoti} roughness={0.82} />
          </mesh>
        )}
        {npc.id === 'grandpa' && (
          <mesh position={[0.12, 1.38, 0.11]} rotation={[0.1, 0, -0.2]}>
            <boxGeometry args={[0.16, 0.55, 0.05]} />
            <meshStandardMaterial color="#e8ddc5" roughness={0.92} />
          </mesh>
        )}

        {/* Arms */}
        {[-0.25, 0.25].map((ax, i) => (
          <group key={i} position={[ax, 1.48, 0]}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <cylinderGeometry args={[0.065, 0.058, 0.26, 10]} />
              <meshStandardMaterial color={npc.shirt} roughness={0.84} />
            </mesh>
            <mesh position={[0, -0.37, 0]} castShadow>
              <cylinderGeometry args={[0.052, 0.042, 0.28, 10]} />
              <meshStandardMaterial color={npc.skin} roughness={0.72} />
            </mesh>
          </group>
        ))}

        {/* Neck & Sculpted Head */}
        <mesh position={[0, 1.66, 0]}>
          <cylinderGeometry args={[0.068, 0.08, 0.14, 10]} />
          <meshStandardMaterial color={npc.skin} roughness={0.72} />
        </mesh>
        <group position={[0, 1.83, 0]}>
          <mesh scale={[0.92, 1.07, 0.96]} castShadow>
            <sphereGeometry args={[0.155, 16, 16]} />
            <meshStandardMaterial color={npc.skin} roughness={0.7} />
          </mesh>
          {/* Hair or turban */}
          {npc.turban ? (
            <mesh position={[0, 0.08, -0.01]} rotation={[0.08, 0, 0]} castShadow>
              <torusGeometry args={[0.135, 0.052, 10, 18]} />
              <meshStandardMaterial color={npc.turban} roughness={0.88} />
            </mesh>
          ) : (
            <>
              <mesh position={[0, 0.045, -0.025]} castShadow>
                <sphereGeometry args={[0.152, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
                <meshStandardMaterial color={npc.id === 'grandpa' ? '#cbd5e1' : '#1f1611'} roughness={0.92} />
              </mesh>
              {/* Hair bun with jasmine gajra for women */}
              {isFemale && (
                <group position={[0, 0.01, -0.165]}>
                  <mesh>
                    <sphereGeometry args={[0.072, 10, 10]} />
                    <meshStandardMaterial color="#1b130e" />
                  </mesh>
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.074, 0.018, 6, 12]} />
                    <meshStandardMaterial color="#fffaf0" />
                  </mesh>
                </group>
              )}
            </>
          )}
          {/* Subtle eyes & grandpa mustache */}
          <mesh position={[-0.052, 0.008, 0.14]}>
            <sphereGeometry args={[0.014, 8, 8]} />
            <meshStandardMaterial color="#1b120c" />
          </mesh>
          <mesh position={[0.052, 0.008, 0.14]}>
            <sphereGeometry args={[0.014, 8, 8]} />
            <meshStandardMaterial color="#1b120c" />
          </mesh>
          {isFemale && (
            <mesh position={[0, 0.05, 0.142]}>
              <sphereGeometry args={[0.013, 6, 6]} />
              <meshStandardMaterial color="#c81e3a" />
            </mesh>
          )}
          {!isChild && !isFemale && (
            <mesh position={[0, -0.052, 0.136]}>
              <boxGeometry args={[0.08, 0.018, 0.018]} />
              <meshStandardMaterial color={npc.id === 'grandpa' ? '#e2e8f0' : '#1e140e'} />
            </mesh>
          )}
        </group>

        {/* Subtle golden interaction indicator */}
        <mesh position={[0, 2.38, 0]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#f5b82e" emissive="#d97706" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Contact shadow */}
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.42, 16]} />
        <meshBasicMaterial color="#1a1108" transparent opacity={0.26} />
      </mesh>
    </group>
  );
}

// Realistic Andhra Ongole / Gangireddu Cow & Bullock
function RealisticCow({ position, rotY = 0, decorated = false, coatColor = '#f2eadb' }) {
  const tailRef = useRef();
  const headRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 2.2 + position[0]) * 0.25;
    if (headRef.current) headRef.current.rotation.x = Math.sin(t * 0.8 + position[2]) * 0.06;
  });

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Contoured barrel torso */}
      <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.92, 1.0, 0.96]} castShadow>
        <capsuleGeometry args={[0.42, 1.05, 10, 18]} />
        <meshStandardMaterial color={coatColor} roughness={0.88} />
      </mesh>
      {/* Authentic Ongole shoulder hump */}
      <mesh position={[0, 1.38, 0.44]} scale={[0.85, 0.95, 1.0]} castShadow>
        <sphereGeometry args={[0.25, 12, 12]} />
        <meshStandardMaterial color={coatColor} roughness={0.88} />
      </mesh>
      {/* Dewlap neck fold */}
      <mesh position={[0, 0.92, 0.72]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.12, 0.36, 0.36]} />
        <meshStandardMaterial color="#e5dac6" roughness={0.9} />
      </mesh>

      {/* Ceremonial embroidered Gangireddu cloth (jhul) */}
      {decorated && (
        <>
          <mesh position={[0, 1.15, -0.08]} castShadow>
            <boxGeometry args={[0.84, 0.56, 1.1]} />
            <meshStandardMaterial color="#9e1b32" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.94, -0.08]}>
            <boxGeometry args={[0.86, 0.1, 1.12]} />
            <meshStandardMaterial color="#e5a922" metalness={0.3} roughness={0.45} />
          </mesh>
        </>
      )}

      {/* Muscular curved neck & sculpted head */}
      <group ref={headRef} position={[0, 1.18, 0.8]}>
        <mesh position={[0, 0.12, 0.18]} rotation={[0.55, 0, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.28, 0.58, 12]} />
          <meshStandardMaterial color={coatColor} roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.2, 0.46]} rotation={[0.45, 0, 0]} scale={[0.85, 0.9, 1.25]} castShadow>
          <sphereGeometry args={[0.21, 14, 14]} />
          <meshStandardMaterial color={coatColor} roughness={0.84} />
        </mesh>
        {/* Dark muzzle snout */}
        <mesh position={[0, 0.08, 0.67]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color="#3c2f28" roughness={0.68} />
        </mesh>
        {/* Drooping ears */}
        <mesh position={[-0.22, 0.24, 0.36]} rotation={[0.2, 0.2, 0.7]}>
          <boxGeometry args={[0.22, 0.05, 0.1]} />
          <meshStandardMaterial color="#e3d6c1" />
        </mesh>
        <mesh position={[0.22, 0.24, 0.36]} rotation={[0.2, -0.2, -0.7]}>
          <boxGeometry args={[0.22, 0.05, 0.1]} />
          <meshStandardMaterial color="#e3d6c1" />
        </mesh>
        {/* Curved painted horns */}
        <mesh position={[-0.14, 0.42, 0.36]} rotation={[-0.25, 0, 0.48]} castShadow>
          <coneGeometry args={[0.042, 0.36, 8]} />
          <meshStandardMaterial color={decorated ? '#c81e3a' : '#857564'} roughness={0.55} />
        </mesh>
        <mesh position={[0.14, 0.42, 0.36]} rotation={[-0.25, 0, -0.48]} castShadow>
          <coneGeometry args={[0.042, 0.36, 8]} />
          <meshStandardMaterial color={decorated ? '#15803d' : '#857564'} roughness={0.55} />
        </mesh>
        {/* Marigold neck garland & brass bell */}
        <mesh position={[0, 0.02, 0.24]} rotation={[0.55, 0, 0]}>
          <torusGeometry args={[0.23, 0.042, 8, 16]} />
          <meshStandardMaterial color="#e86f10" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.22, 0.34]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#d49b27" metalness={0.7} roughness={0.28} />
        </mesh>
      </group>

      {/* Four contoured legs with dark hooves */}
      {[[-0.24, 0.52], [0.24, 0.52], [-0.24, -0.52], [0.24, -0.52]].map(([lx, lz], i) => (
        <group key={i} position={[lx, 0.72, lz]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.072, 0.44, 10]} />
            <meshStandardMaterial color={coatColor} roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.5, 0]} castShadow>
            <cylinderGeometry args={[0.068, 0.056, 0.34, 10]} />
            <meshStandardMaterial color="#e3d6c1" roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.69, 0.02]}>
            <cylinderGeometry args={[0.062, 0.07, 0.08, 8]} />
            <meshStandardMaterial color="#2c241d" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Swinging Tail */}
      <group ref={tailRef} position={[0, 1.12, -0.82]}>
        <mesh position={[0, -0.32, -0.05]} rotation={[0.15, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.018, 0.68, 6]} />
          <meshStandardMaterial color="#e3d6c1" />
        </mesh>
        <mesh position={[0, -0.68, -0.09]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial color="#3c2f28" />
        </mesh>
      </group>
    </group>
  );
}

// Animated Gangireddu parade
function GangiredduParadeUnit({ active }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.24;
    const rx = 18 + Math.cos(t) * 6.5;
    const rz = -11 + Math.sin(t) * 4.5;
    ref.current.position.set(rx, Math.abs(Math.sin(t * 9)) * 0.03, rz);
    ref.current.rotation.y = -t;
  });

  return (
    <group ref={ref} position={[22, 0, -11]}>
      <RealisticCow position={[0, 0, 0]} decorated coatColor="#f2eadb" />
    </group>
  );
}

// Detailed Showmanship Rooster
function RealisticRooster({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.9) * 0.35;
  });
  return (
    <group ref={ref} position={position}>
      {/* Feathered body */}
      <mesh position={[0, 0.44, 0]} rotation={[0.25, 0, 0]} scale={[0.8, 0.95, 1.2]} castShadow>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#9a4b1e" roughness={0.78} />
      </mesh>
      {/* Arched golden-hackle neck */}
      <mesh position={[0, 0.64, 0.17]} rotation={[-0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.12, 0.28, 10]} />
        <meshStandardMaterial color="#c97b1e" roughness={0.7} />
      </mesh>
      {/* Head, comb, beak */}
      <mesh position={[0, 0.78, 0.21]} castShadow>
        <sphereGeometry args={[0.095, 10, 10]} />
        <meshStandardMaterial color="#b05c1c" />
      </mesh>
      <mesh position={[0, 0.88, 0.21]}>
        <boxGeometry args={[0.035, 0.1, 0.13]} />
        <meshStandardMaterial color="#c81e3a" />
      </mesh>
      <mesh position={[0, 0.76, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.03, 0.1, 6]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>
      {/* Sweeping iridescent emerald tail plumes */}
      {[-0.14, 0, 0.14].map((rx, i) => (
        <mesh key={i} position={[rx * 0.6, 0.66, -0.28]} rotation={[0.85, rx, 0]} castShadow>
          <coneGeometry args={[0.08, 0.48, 6]} />
          <meshStandardMaterial color={i === 1 ? '#0f5132' : '#14532d'} roughness={0.45} metalness={0.25} />
        </mesh>
      ))}
      {/* Legs */}
      <mesh position={[-0.08, 0.18, 0]}>
        <cylinderGeometry args={[0.018, 0.015, 0.36, 6]} />
        <meshStandardMaterial color="#c98e2b" />
      </mesh>
      <mesh position={[0.08, 0.18, 0]}>
        <cylinderGeometry args={[0.018, 0.015, 0.36, 6]} />
        <meshStandardMaterial color="#c98e2b" />
      </mesh>
    </group>
  );
}

export function VillageNPCs({ visualStage, gangiredduDone }) {
  const setDialogue = useGameStore((s) => s.setDialogue);

  const crowdNPCs = [
    { id: 'c1', x: -4, z: -2, rotY: 0.4, shirt: '#a23b72', dhoti: '#f4e8c1', turban: null, skin: '#a36b42' },
    { id: 'c2', x: 13, z: -10, rotY: 1.2, shirt: '#1b6b58', dhoti: '#f5f0e2', turban: '#e0d3b6', skin: '#9f663e' },
    { id: 'c3', x: 22, z: -13, rotY: -1.1, shirt: '#b84b24', dhoti: '#f4ebd0', turban: '#d9b589', skin: '#a97045' },
    { id: 'c4', x: 16, z: -15, rotY: 0, shirt: '#2b5876', dhoti: '#f3ede0', turban: null, skin: '#9c633c' },
    { id: 'c5', x: 6, z: 2, rotY: 0.8, shirt: '#b58420', dhoti: '#f5f0e2', turban: null, skin: '#a66d43' },
    { id: 'c6', x: 24, z: -10, rotY: -0.7, shirt: '#8f2d3f', dhoti: '#f7efe0', turban: null, skin: '#ad7246' },
  ].slice(0, Math.min(6, visualStage * 2));

  return (
    <group>
      {NPC_DATA.map((npc) => (
        <RealisticVillager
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

      {crowdNPCs.map((c) => (
        <RealisticVillager key={c.id} npc={c} onClick={() => {}} />
      ))}

      {/* Realistic Ongole farm cow + grazing calf near cattle shed */}
      <RealisticCow position={[-28.5, 0, 26.8]} rotY={0.45} coatColor="#f2eadb" />
      <RealisticCow position={[-26.2, 0, 28.4]} rotY={-0.75} coatColor="#c6a98a" />

      <RealisticRooster position={[14, 0, -13.5]} />
      {(visualStage >= 2 || gangiredduDone) && <GangiredduParadeUnit active={gangiredduDone} />}
    </group>
  );
}
