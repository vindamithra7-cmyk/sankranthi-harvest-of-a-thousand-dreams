import React, { useMemo } from 'react';
import { CropPlot3D } from '../farming/CropPlot3D';
import { useGameStore } from '../systems/gameStore';
import { getWoodTexture, getRoofTileTextures, getStoneTexture } from '../utils/textures';

export function FarmArea() {
  const plots = useGameStore((s) => s.plots);
  const nearbyPlotId = useGameStore((s) => s.nearbyPlotId);
  const selectedPlotId = useGameStore((s) => s.selectedPlotId);
  const irrigationOpen = useGameStore((s) => s.irrigationOpen);
  const toggleIrrigation = useGameStore((s) => s.toggleIrrigation);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const tendCattle = useGameStore((s) => s.tendCattle);

  const woodMap = useMemo(() => getWoodTexture('#5e381c'), []);
  const roofSet = useMemo(() => getRoofTileTextures('#8f391f'), []);
  const stoneSet = useMemo(() => getStoneTexture('#9d9381'), []);

  return (
    <group>
      {/* Farmland earthy meadow pad */}
      <mesh position={[-18.2, 0.015, 18.6]} receiveShadow>
        <boxGeometry args={[24.5, 0.03, 20.5]} />
        <meshStandardMaterial color="#658541" roughness={0.96} />
      </mesh>

      {/* Farm Entrance Timber Gate Arch */}
      <group position={[-16, 0, 7.6]}>
        <mesh position={[-2.6, 1.85, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.22, 3.7, 10]} />
          <meshStandardMaterial map={woodMap} roughness={0.9} />
        </mesh>
        <mesh position={[2.6, 1.85, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.22, 3.7, 10]} />
          <meshStandardMaterial map={woodMap} roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.6, 0]} castShadow>
          <boxGeometry args={[6.1, 0.4, 0.4]} />
          <meshStandardMaterial color="#6f2f17" roughness={0.88} />
        </mesh>
        <mesh position={[0, 3.88, 0]}>
          <boxGeometry args={[6.4, 0.14, 0.54]} />
          <meshStandardMaterial map={roofSet.map} roughness={0.85} />
        </mesh>
      </group>

      {/* Split-rail natural wooden farm perimeter fence */}
      {[-28, -24, -20, -11, -7].map((x, i) => (
        <mesh key={`f${i}`} position={[x, 0.56, 8.2]} castShadow>
          <cylinderGeometry args={[0.09, 0.11, 1.12, 7]} />
          <meshStandardMaterial map={woodMap} roughness={0.92} />
        </mesh>
      ))}
      <mesh position={[-23.5, 0.72, 8.2]}>
        <boxGeometry args={[9.2, 0.12, 0.1]} />
        <meshStandardMaterial map={woodMap} roughness={0.92} />
      </mesh>
      <mesh position={[-23.5, 0.42, 8.2]}>
        <boxGeometry args={[9.2, 0.1, 0.08]} />
        <meshStandardMaterial map={woodMap} roughness={0.92} />
      </mesh>
      <mesh position={[-9.5, 0.72, 8.2]}>
        <boxGeometry args={[5.8, 0.12, 0.1]} />
        <meshStandardMaterial map={woodMap} roughness={0.92} />
      </mesh>
      <mesh position={[-9.5, 0.42, 8.2]}>
        <boxGeometry args={[5.8, 0.1, 0.08]} />
        <meshStandardMaterial map={woodMap} roughness={0.92} />
      </mesh>

      {/* Irrigation Channels with stone lining */}
      {[15.4, 21.1].map((z, i) => (
        <group key={i} position={[-18.0, 0.03, z]}>
          <mesh receiveShadow>
            <boxGeometry args={[19.8, 0.05, 0.96]} />
            <meshStandardMaterial color="#8f8370" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[19.5, 0.04, 0.66]} />
            <meshStandardMaterial
              color={irrigationOpen ? '#2b8ea8' : '#6f6152'}
              roughness={irrigationOpen ? 0.1 : 0.95}
              metalness={irrigationOpen ? 0.35 : 0}
            />
          </mesh>
        </group>
      ))}

      {/* Heritage Granite Stone Well & Pulley */}
      <group
        position={[-29.5, 0, 16.5]}
        onClick={(e) => {
          e.stopPropagation();
          toggleIrrigation();
        }}
      >
        <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.55, 1.72, 1.36, 18]} />
          <meshStandardMaterial
            map={stoneSet.map}
            bumpMap={stoneSet.bumpMap}
            bumpScale={0.05}
            roughness={0.92}
          />
        </mesh>
        <mesh position={[0, 1.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.45, 0.14, 8, 20]} />
          <meshStandardMaterial color="#a49984" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.32, 16]} />
          <meshStandardMaterial color="#1f6f8a" roughness={0.08} metalness={0.4} />
        </mesh>
        {/* Timber pulley frame + brass bucket */}
        <mesh position={[-1.35, 1.95, 0]} castShadow>
          <boxGeometry args={[0.18, 2.3, 0.18]} />
          <meshStandardMaterial map={woodMap} roughness={0.88} />
        </mesh>
        <mesh position={[1.35, 1.95, 0]} castShadow>
          <boxGeometry args={[0.18, 2.3, 0.18]} />
          <meshStandardMaterial map={woodMap} roughness={0.88} />
        </mesh>
        <mesh position={[0, 3.05, 0]} castShadow>
          <boxGeometry args={[3.15, 0.2, 0.24]} />
          <meshStandardMaterial map={woodMap} roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.04, 6, 14]} />
          <meshStandardMaterial color="#374151" metalness={0.75} roughness={0.35} />
        </mesh>
        <mesh position={[0, 2.0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 1.35, 6]} />
          <meshStandardMaterial color="#c9b18a" />
        </mesh>
        <mesh position={[0.92, 1.56, 0.72]} castShadow>
          <cylinderGeometry args={[0.2, 0.16, 0.34, 10]} />
          <meshStandardMaterial color="#b98a38" metalness={0.65} roughness={0.3} />
        </mesh>
      </group>

      {/* Granary Storage Shed with Mangalore tile roof & grain sacks */}
      <group
        position={[-30.5, 0, 10.2]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('inventory');
        }}
      >
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 3.0, 4.2]} />
          <meshStandardMaterial color="#d2c0a0" roughness={0.92} />
        </mesh>
        <mesh position={[0, 3.72, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
          <coneGeometry args={[3.95, 1.85, 4]} />
          <meshStandardMaterial
            map={roofSet.map}
            bumpMap={roofSet.bumpMap}
            bumpScale={0.07}
            roughness={0.82}
          />
        </mesh>
        <mesh position={[2.42, 1.15, 0]}>
          <boxGeometry args={[0.15, 2.05, 1.45]} />
          <meshStandardMaterial map={woodMap} roughness={0.82} />
        </mesh>
        {/* Burlap grain sacks beside door */}
        <mesh position={[2.8, 0.42, 1.2]} castShadow>
          <sphereGeometry args={[0.42, 10, 8]} />
          <meshStandardMaterial color="#9e8256" roughness={0.96} />
        </mesh>
        <mesh position={[2.75, 0.36, 1.78]} castShadow>
          <sphereGeometry args={[0.36, 10, 8]} />
          <meshStandardMaterial color="#8f744c" roughness={0.96} />
        </mesh>
      </group>

      {/* Cattle Area Haystack & Stone Trough */}
      <group
        position={[-30.8, 0, 27.6]}
        onClick={(e) => {
          e.stopPropagation();
          tendCattle();
        }}
      >
        <mesh position={[-1.4, 1.15, 0.8]} castShadow receiveShadow>
          <coneGeometry args={[1.6, 2.35, 14]} />
          <meshStandardMaterial color="#c49a3f" roughness={0.98} />
        </mesh>
        <mesh position={[1.4, 0.35, 1.6]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.68, 0.9]} />
          <meshStandardMaterial color="#9e927f" roughness={0.92} />
        </mesh>
        <mesh position={[1.4, 0.7, 1.6]}>
          <boxGeometry args={[1.82, 0.06, 0.66]} />
          <meshStandardMaterial color="#2a8fa8" roughness={0.1} metalness={0.3} />
        </mesh>
      </group>

      {/* 12 Interactive Crop Plots */}
      {plots.map((plot) => (
        <CropPlot3D
          key={plot.id}
          plot={plot}
          isNearby={nearbyPlotId === plot.id}
          isSelected={selectedPlotId === plot.id}
        />
      ))}
    </group>
  );
}
