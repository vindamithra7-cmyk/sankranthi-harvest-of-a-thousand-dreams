import React from 'react';
import { CropPlot3D } from '../farming/CropPlot3D';
import { useGameStore } from '../systems/gameStore';

export function FarmArea() {
  const plots = useGameStore((s) => s.plots);
  const nearbyPlotId = useGameStore((s) => s.nearbyPlotId);
  const selectedPlotId = useGameStore((s) => s.selectedPlotId);
  const irrigationOpen = useGameStore((s) => s.irrigationOpen);
  const toggleIrrigation = useGameStore((s) => s.toggleIrrigation);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const tendCattle = useGameStore((s) => s.tendCattle);

  return (
    <group>
      {/* Farmland earthy base pad */}
      <mesh position={[-18.2, 0.015, 18.6]} receiveShadow>
        <boxGeometry args={[24.5, 0.03, 20.5]} />
        <meshStandardMaterial color="#87a855" roughness={0.95} />
      </mesh>

      {/* Farm Entrance Arch */}
      <group position={[-16, 0, 7.6]}>
        <mesh position={[-2.6, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 3.6, 8]} />
          <meshStandardMaterial color="#7c4a21" />
        </mesh>
        <mesh position={[2.6, 1.8, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 3.6, 8]} />
          <meshStandardMaterial color="#7c4a21" />
        </mesh>
        <mesh position={[0, 3.55, 0]} castShadow>
          <boxGeometry args={[6.0, 0.48, 0.48]} />
          <meshStandardMaterial color="#9a3412" />
        </mesh>
      </group>

      {/* Wooden farm perimeter fence */}
      {[-28, -24, -20, -11, -7].map((x, i) => (
        <mesh key={`f${i}`} position={[x, 0.55, 8.2]} castShadow>
          <boxGeometry args={[0.24, 1.1, 0.24]} />
          <meshStandardMaterial color="#8c5a32" />
        </mesh>
      ))}
      <mesh position={[-23.5, 0.72, 8.2]}>
        <boxGeometry args={[9.2, 0.14, 0.12]} />
        <meshStandardMaterial color="#a47144" />
      </mesh>
      <mesh position={[-9.5, 0.72, 8.2]}>
        <boxGeometry args={[5.8, 0.14, 0.12]} />
        <meshStandardMaterial color="#a47144" />
      </mesh>

      {/* Irrigation Channels */}
      <mesh position={[-18.0, 0.04, 15.4]} receiveShadow>
        <boxGeometry args={[19.5, 0.06, 0.75]} />
        <meshStandardMaterial
          color={irrigationOpen ? '#38bdf8' : '#7a6c5d'}
          roughness={irrigationOpen ? 0.12 : 0.9}
          metalness={irrigationOpen ? 0.15 : 0}
        />
      </mesh>
      <mesh position={[-18.0, 0.04, 21.1]} receiveShadow>
        <boxGeometry args={[19.5, 0.06, 0.75]} />
        <meshStandardMaterial
          color={irrigationOpen ? '#38bdf8' : '#7a6c5d'}
          roughness={irrigationOpen ? 0.12 : 0.9}
        />
      </mesh>

      {/* Stone Well & Irrigation Gate */}
      <group
        position={[-29.5, 0, 16.5]}
        onClick={(e) => {
          e.stopPropagation();
          toggleIrrigation();
        }}
      >
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.55, 1.75, 1.3, 14]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.28, 14]} />
          <meshStandardMaterial color="#0284c7" roughness={0.1} />
        </mesh>
        {/* Overhead pulley beam */}
        <mesh position={[-1.35, 1.9, 0]} castShadow>
          <boxGeometry args={[0.18, 2.2, 0.18]} />
          <meshStandardMaterial color="#6e4322" />
        </mesh>
        <mesh position={[1.35, 1.9, 0]} castShadow>
          <boxGeometry args={[0.18, 2.2, 0.18]} />
          <meshStandardMaterial color="#6e4322" />
        </mesh>
        <mesh position={[0, 2.95, 0]} castShadow>
          <boxGeometry args={[3.1, 0.2, 0.24]} />
          <meshStandardMaterial color="#6e4322" />
        </mesh>
      </group>

      {/* Storage Shed */}
      <group
        position={[-30.5, 0, 10.2]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('inventory');
        }}
      >
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 3.0, 4.2]} />
          <meshStandardMaterial color="#b47b44" />
        </mesh>
        <mesh position={[0, 3.65, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[3.8, 1.8, 4]} />
          <meshStandardMaterial color="#a13d22" />
        </mesh>
        <mesh position={[2.42, 1.15, 0]}>
          <boxGeometry args={[0.15, 2.0, 1.4]} />
          <meshStandardMaterial color="#5c3317" />
        </mesh>
      </group>

      {/* Cattle Area Haystack & Trough */}
      <group
        position={[-30.8, 0, 27.6]}
        onClick={(e) => {
          e.stopPropagation();
          tendCattle();
        }}
      >
        <mesh position={[-1.4, 1.1, 0.8]} castShadow>
          <coneGeometry args={[1.5, 2.2, 10]} />
          <meshStandardMaterial color="#d9a441" roughness={0.95} />
        </mesh>
        <mesh position={[1.4, 0.35, 1.6]} castShadow>
          <boxGeometry args={[2.0, 0.65, 0.85]} />
          <meshStandardMaterial color="#8c5a32" />
        </mesh>
        <mesh position={[1.4, 0.69, 1.6]}>
          <boxGeometry args={[1.8, 0.08, 0.65]} />
          <meshStandardMaterial color="#38bdf8" />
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
