import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CropMesh } from './CropMesh';
import { useGameStore } from '../systems/gameStore';

export function CropPlot3D({ plot, isNearby, isSelected }) {
  const ringRef = useRef();
  const useToolOnPlot = useGameStore((s) => s.useToolOnPlot);
  const setSelectedPlotId = useGameStore((s) => s.setSelectedPlotId);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    if (plot.cropId && plot.stage === 3) {
      ringRef.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 4.5) * 0.04);
    } else {
      ringRef.current.scale.setScalar(1);
    }
  });

  // Soil color reflects ploughing + moisture richness
  const soilColor = !plot.unlocked
    ? '#859066'
    : plot.ploughed || plot.cropId
    ? plot.moisture > 55
      ? '#4b311d'
      : plot.moisture > 28
      ? '#6d472a'
      : '#936843'
    : '#8f754d';

  const healthHex =
    plot.healthColor === 'red' ? '#ef4444' : plot.healthColor === 'yellow' ? '#facc15' : '#22c55e';

  const handleClick = (e) => {
    e.stopPropagation();
    setSelectedPlotId(plot.id);
    useToolOnPlot(plot.id);
  };

  return (
    <group position={[plot.x, 0, plot.z]}>
      {/* Wooden/mud plot border */}
      <mesh
        position={[0, 0.07, 0]}
        receiveShadow
        onClick={handleClick}
        onPointerOver={() => setSelectedPlotId(plot.id)}
      >
        <boxGeometry args={[3.95, 0.14, 4.35]} />
        <meshStandardMaterial color={plot.unlocked ? '#8c6239' : '#7c826d'} roughness={0.95} />
      </mesh>

      {/* Main soil bed */}
      <mesh position={[0, 0.11, 0]} receiveShadow onClick={handleClick}>
        <boxGeometry args={[3.55, 0.12, 3.95]} />
        <meshStandardMaterial color={soilColor} roughness={plot.moisture > 55 ? 0.52 : 0.92} />
      </mesh>

      {/* Ploughed furrows */}
      {plot.unlocked && (plot.ploughed || plot.cropId) && (
        <group position={[0, 0.17, 0]}>
          {[-1.1, -0.35, 0.35, 1.1].map((zOff, i) => (
            <mesh key={i} position={[0, 0, zOff]} receiveShadow>
              <boxGeometry args={[3.3, 0.07, 0.3]} />
              <meshStandardMaterial color={plot.moisture > 55 ? '#3d2716' : '#5f3c22'} roughness={0.85} />
            </mesh>
          ))}
        </group>
      )}

      {/* Weeds on neglected unploughed plots */}
      {plot.unlocked && !plot.cropId && plot.weedLevel > 15 && (
        <group position={[0, 0.18, 0]}>
          {[[-1, -1], [0.8, -0.6], [-0.4, 0.9], [1.0, 1.1], [0, -1.2]].map(([wx, wz], i) => (
            <mesh key={i} position={[wx, 0.14, wz]}>
              <coneGeometry args={[0.18, 0.34, 5]} />
              <meshStandardMaterial color="#5c7d36" />
            </mesh>
          ))}
        </group>
      )}

      {/* Locked sign overlay */}
      {!plot.unlocked && (
        <group position={[0, 0.4, 0]}>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.16, 0.85, 0.16]} />
            <meshStandardMaterial color="#6e4a2b" />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[1.4, 0.55, 0.12]} />
            <meshStandardMaterial color="#c49a6c" />
          </mesh>
        </group>
      )}

      {/* Water shimmer edge when irrigated & moist */}
      {plot.unlocked && plot.moisture > 60 && (
        <mesh position={[0, 0.165, 1.88]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.4, 0.22]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.55} roughness={0.1} />
        </mesh>
      )}

      {/* Growing 3D crop */}
      {plot.cropId && (
        <CropMesh
          cropId={plot.cropId}
          stage={plot.stage}
          healthColor={plot.healthColor}
          seed={plot.x + plot.z}
        />
      )}

      {/* Pest warning floating marker */}
      {plot.pestId && (
        <mesh position={[0, 1.75, 0]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.65} />
        </mesh>
      )}

      {/* Harvest-ready sparkling beacon */}
      {plot.cropId && plot.stage === 3 && (
        <mesh ref={ringRef} position={[0, 1.95, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={0.8} />
        </mesh>
      )}

      {/* Health indicator strip & selection highlight */}
      {plot.unlocked && (
        <mesh position={[0, 0.16, -2.02]}>
          <boxGeometry args={[3.2, 0.06, 0.14]} />
          <meshStandardMaterial
            color={healthHex}
            emissive={healthHex}
            emissiveIntensity={isNearby || isSelected ? 0.65 : 0.22}
          />
        </mesh>
      )}

      {(isNearby || isSelected) && plot.unlocked && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.55, 2.75, 4]} />
          <meshBasicMaterial color="#fbbf24" transparent opacity={0.85} />
        </mesh>
      )}
    </group>
  );
}
