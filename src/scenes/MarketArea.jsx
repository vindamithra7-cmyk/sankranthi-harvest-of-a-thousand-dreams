import React, { useMemo } from 'react';
import { useGameStore } from '../systems/gameStore';
import { getStoneTexture, getWoodTexture, getRoofTileTextures, getPlasterTexture } from '../utils/textures';

function MarketStall({ position, rotY = 0, awningColor, produceLevel, onClick }) {
  const woodMap = useMemo(() => getWoodTexture('#6b4222'), []);
  return (
    <group position={position} rotation={[0, rotY, 0]} onClick={onClick}>
      {/* Timber counter */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.85, 1.1, 2.1]} />
        <meshStandardMaterial map={woodMap} roughness={0.88} />
      </mesh>
      {/* Draped front cloth skirt */}
      <mesh position={[0, 0.68, 1.07]}>
        <boxGeometry args={[3.72, 0.92, 0.05]} />
        <meshStandardMaterial color={awningColor} roughness={0.88} />
      </mesh>
      {/* Poles */}
      {[[-1.78, -0.88], [1.78, -0.88], [-1.78, 0.88], [1.78, 0.88]].map(([px, pz], i) => (
        <mesh key={i} position={[px, 1.85, pz]} castShadow>
          <cylinderGeometry args={[0.08, 0.09, 2.7, 8]} />
          <meshStandardMaterial map={woodMap} roughness={0.88} />
        </mesh>
      ))}
      {/* Woven canvas awning */}
      <mesh position={[0, 3.16, 0]} rotation={[0.18, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.45, 0.12, 2.95]} />
        <meshStandardMaterial color={awningColor} roughness={0.86} />
      </mesh>
      <mesh position={[0, 3.21, 0]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[1.05, 0.13, 2.96]} />
        <meshStandardMaterial color="#f5ecd8" roughness={0.88} />
      </mesh>
      {/* Woven bamboo produce baskets with harvests */}
      {produceLevel >= 1 && (
        <group position={[-1.02, 1.38, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.3, 0.24, 12]} />
            <meshStandardMaterial color="#9e7442" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.32, 10, 8]} />
            <meshStandardMaterial color="#b92a23" roughness={0.7} />
          </mesh>
        </group>
      )}
      {produceLevel >= 2 && (
        <group position={[0, 1.38, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.44, 0.32, 0.24, 12]} />
            <meshStandardMaterial color="#9e7442" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.34, 10, 8]} />
            <meshStandardMaterial color="#d9a124" roughness={0.75} />
          </mesh>
        </group>
      )}
      {produceLevel >= 3 && (
        <group position={[1.04, 1.38, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.42, 0.3, 0.24, 12]} />
            <meshStandardMaterial color="#9e7442" roughness={0.94} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.32, 10, 8]} />
            <meshStandardMaterial color="#3c7a2d" roughness={0.78} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function MarketArea({ visualStage }) {
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const stoneSet = useMemo(() => getStoneTexture('#cbbda3'), []);
  const plasterMap = useMemo(() => getPlasterTexture('#f0e4c8'), []);
  const roofSet = useMemo(() => getRoofTileTextures('#155e59'), []);
  const pongalRoof = useMemo(() => getRoofTileTextures('#9a481e'), []);
  const woodMap = useMemo(() => getWoodTexture('#5d361b'), []);

  return (
    <group>
      {/* Dressed cobblestone Market Square */}
      <mesh position={[17.5, 0.02, 17.8]} receiveShadow>
        <boxGeometry args={[21.5, 0.04, 19.5]} />
        <meshStandardMaterial
          map={stoneSet.map}
          bumpMap={stoneSet.bumpMap}
          bumpScale={0.04}
          roughness={0.92}
        />
      </mesh>

      {/* 4 Interactive Buyer Stalls (natural rich textile colors) */}
      <MarketStall
        position={[12, 0, 12.8]}
        awningColor="#b84b1e"
        produceLevel={Math.max(1, visualStage)}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[22, 0, 12.8]}
        awningColor="#92264e"
        produceLevel={visualStage}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[12, 0, 23]}
        rotY={Math.PI}
        awningColor="#276335"
        produceLevel={visualStage}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />
      <MarketStall
        position={[22, 0, 23]}
        rotY={Math.PI}
        awningColor="#1d5b79"
        produceLevel={Math.max(1, visualStage)}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('market');
        }}
      />

      {/* Lakshmi's Seed & Tool Shop */}
      <group
        position={[33, 0, 12.2]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('shop');
        }}
      >
        <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.8, 3.6, 5.4]} />
          <meshStandardMaterial map={plasterMap} roughness={0.9} />
        </mesh>
        <mesh position={[0, 4.25, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
          <coneGeometry args={[4.75, 1.95, 4]} />
          <meshStandardMaterial
            map={roofSet.map}
            bumpMap={roofSet.bumpMap}
            bumpScale={0.07}
            roughness={0.82}
          />
        </mesh>
        <mesh position={[0, 2.7, 3.2]} rotation={[0.25, 0, 0]} castShadow>
          <boxGeometry args={[5.4, 0.16, 1.85]} />
          <meshStandardMaterial color="#b97719" roughness={0.82} />
        </mesh>
      </group>

      {/* Community Pongal Kitchen Pavilion */}
      <group
        position={[20, 0, 33]}
        onClick={(e) => {
          e.stopPropagation();
          setActiveModal('pongal');
        }}
      >
        <mesh position={[0, 0.18, 0]} receiveShadow>
          <boxGeometry args={[7.2, 0.36, 5.2]} />
          <meshStandardMaterial
            map={stoneSet.map}
            bumpMap={stoneSet.bumpMap}
            bumpScale={0.04}
            roughness={0.92}
          />
        </mesh>
        {[[-3, -2], [3, -2], [-3, 2], [3, 2]].map(([px, pz], i) => (
          <mesh key={i} position={[px, 1.62, pz]} castShadow>
            <cylinderGeometry args={[0.14, 0.17, 2.9, 10]} />
            <meshStandardMaterial map={woodMap} roughness={0.86} />
          </mesh>
        ))}
        <mesh position={[0, 4.18, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[5.9, 1.9, 4]} />
          <meshStandardMaterial
            map={pongalRoof.map}
            bumpMap={pongalRoof.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>
        {/* Polished traditional brass Pongal pot */}
        <mesh position={[0, 0.92, 0]} castShadow>
          <sphereGeometry args={[0.78, 18, 16]} />
          <meshStandardMaterial color="#c99624" metalness={0.78} roughness={0.26} />
        </mesh>
        <mesh position={[0, 1.56, 0]}>
          <torusGeometry args={[0.45, 0.08, 8, 16]} />
          <meshStandardMaterial color="#b3821c" metalness={0.78} roughness={0.26} />
        </mesh>
        <mesh position={[0, 1.66, 0]}>
          <sphereGeometry args={[0.42, 12, 10]} />
          <meshStandardMaterial color="#fff8e6" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
