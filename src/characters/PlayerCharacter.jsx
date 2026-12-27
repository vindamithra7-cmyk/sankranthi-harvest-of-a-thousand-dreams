import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../systems/gameStore';
import { resolvePlayerPosition, dist2D } from '../utils/collision';
import { INTERACT_STATIONS, NPC_DATA } from '../data/village';

export function PlayerCharacter({ keysRef, joystickRef, cameraYawRef, cameraPitchRef, cameraDistRef }) {
  const groupRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const bodyRef = useRef();

  const { camera } = useThree();
  const screen = useGameStore((s) => s.screen);
  const selectedTool = useGameStore((s) => s.selectedTool);
  const posRef = useRef({ x: -13.5, z: 9.8 });
  const rotRef = useRef(Math.PI);
  const swingRef = useRef(0);
  const syncTimerRef = useRef(0);

  // Sync position when teleporting or starting new game
  const storePos = useGameStore((s) => s.playerPos);
  useEffect(() => {
    const d = dist2D(posRef.current.x, posRef.current.z, storePos.x, storePos.z);
    if (d > 2.2) {
      posRef.current = { x: storePos.x, z: storePos.z };
    }
  }, [storePos]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(0.05, rawDelta);
    const state = useGameStore.getState();

    // Main menu scenic slow orbiting camera
    if (state.screen === 'menu') {
      const t = performance.now() * 0.00016;
      const radius = 34;
      camera.position.set(Math.sin(t) * radius, 13.5, Math.cos(t) * radius - 3);
      camera.lookAt(0, 2.2, 0);
      return;
    }

    // Grand Ending showcase orbit
    if (state.screen === 'ending') {
      const t = performance.now() * 0.00028;
      camera.position.set(18 + Math.sin(t) * 24, 12, -12 + Math.cos(t) * 24);
      camera.lookAt(18, 2.4, -13);
      return;
    }

    const blocked = Boolean(state.activeModal) || state.screen === 'paused';
    const keys = keysRef.current;
    const joy = joystickRef.current;

    let ix = 0;
    let iz = 0;
    if (!blocked) {
      if (keys['w'] || keys['arrowup']) iz -= 1;
      if (keys['s'] || keys['arrowdown']) iz += 1;
      if (keys['a'] || keys['arrowleft']) ix -= 1;
      if (keys['d'] || keys['arrowright']) ix += 1;
      if (Math.abs(joy.x) > 0.1 || Math.abs(joy.y) > 0.1) {
        ix += joy.x;
        iz += joy.y;
      }
    }

    const mag = Math.hypot(ix, iz);
    const isMoving = mag > 0.08;
    const running = Boolean(keys['shift']);
    const speed = running ? 11.2 : 7.6;

    if (isMoving) {
      const nx = ix / Math.max(1, mag);
      const nz = iz / Math.max(1, mag);

      const yaw = cameraYawRef.current;
      const forwardX = -Math.sin(yaw);
      const forwardZ = -Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      const moveX = rightX * nx - forwardX * nz;
      const moveZ = rightZ * nx - forwardZ * nz;

      const resolved = resolvePlayerPosition(
        posRef.current.x + moveX * speed * dt,
        posRef.current.z + moveZ * speed * dt
      );
      posRef.current = resolved;

      const targetYaw = Math.atan2(moveX, moveZ);
      let diff = targetYaw - rotRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      rotRef.current += diff * Math.min(1, dt * 12);
    }

    if (groupRef.current) {
      groupRef.current.position.set(posRef.current.x, 0, posRef.current.z);
      groupRef.current.rotation.y = rotRef.current;
    }

    const t = performance.now() * (running ? 0.0135 : 0.009);
    const legSwing = isMoving ? Math.sin(t) * (running ? 0.62 : 0.42) : 0;
    if (leftLegRef.current) leftLegRef.current.rotation.x = legSwing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -legSwing;
    if (leftArmRef.current) leftArmRef.current.rotation.x = -legSwing * 0.65;
    if (rightArmRef.current) {
      swingRef.current = Math.max(0, swingRef.current - dt * 4);
      rightArmRef.current.rotation.x = legSwing * 0.55 - swingRef.current * 1.1;
    }
    if (bodyRef.current) {
      bodyRef.current.position.y = isMoving
        ? Math.abs(Math.sin(t)) * 0.06
        : Math.sin(performance.now() * 0.0026) * 0.015;
    }

    // Smooth third-person camera follow
    const camYaw = cameraYawRef.current;
    const camPitch = cameraPitchRef.current;
    const camDist = cameraDistRef.current;
    const desiredCamX = posRef.current.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
    const desiredCamY = 1.65 + Math.sin(camPitch) * camDist;
    const desiredCamZ = posRef.current.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;

    camera.position.lerp(new THREE.Vector3(desiredCamX, desiredCamY, desiredCamZ), Math.min(1, dt * 8));
    camera.lookAt(posRef.current.x, 1.38, posRef.current.z);

    // Periodically sync nearby stations / NPCs / plots and player coords to store
    syncTimerRef.current += dt;
    if (syncTimerRef.current >= 0.14) {
      syncTimerRef.current = 0;
      state.setPlayerTransform({ x: posRef.current.x, z: posRef.current.z }, rotRef.current);

      let nearStation = null;
      let bestSDist = Infinity;
      for (const st of INTERACT_STATIONS) {
        const d = dist2D(posRef.current.x, posRef.current.z, st.x, st.z);
        if (d < st.radius && d < bestSDist) {
          bestSDist = d;
          nearStation = st;
        }
      }

      let nearNpc = null;
      let bestNDist = Infinity;
      for (const npc of NPC_DATA) {
        const d = dist2D(posRef.current.x, posRef.current.z, npc.x, npc.z);
        if (d < 3.4 && d < bestNDist) {
          bestNDist = d;
          nearNpc = npc;
        }
      }

      let nearPlot = null;
      let bestPDist = Infinity;
      for (const p of state.plots) {
        const d = dist2D(posRef.current.x, posRef.current.z, p.x, p.z);
        if (d < 3.2 && d < bestPDist) {
          bestPDist = d;
          nearPlot = p.id;
        }
      }

      state.setNearby(nearStation, nearNpc, nearPlot);
    }
  });

  if (screen === 'menu') {
    return null;
  }

  // Realistic South Indian human proportions (head ~ 1/7.5 of total height)
  return (
    <group ref={groupRef} position={[-13.5, 0, 9.8]}>
      <group ref={bodyRef}>
        {/* Left Leg (cotton pancha/dhoti fold + ankle + leather chappal) */}
        <group ref={leftLegRef} position={[-0.12, 0.96, 0]}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.105, 0.56, 12]} />
            <meshStandardMaterial color="#f5f0e2" roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.7, 0]} castShadow>
            <cylinderGeometry args={[0.088, 0.068, 0.36, 12]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>
          {/* Traditional leather sandal */}
          <mesh position={[0, -0.91, 0.06]} castShadow>
            <boxGeometry args={[0.13, 0.06, 0.27]} />
            <meshStandardMaterial color="#4a2b14" roughness={0.75} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group ref={rightLegRef} position={[0.12, 0.96, 0]}>
          <mesh position={[0, -0.28, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.105, 0.56, 12]} />
            <meshStandardMaterial color="#f5f0e2" roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.7, 0]} castShadow>
            <cylinderGeometry args={[0.088, 0.068, 0.36, 12]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.91, 0.06]} castShadow>
            <boxGeometry args={[0.13, 0.06, 0.27]} />
            <meshStandardMaterial color="#4a2b14" roughness={0.75} />
          </mesh>
        </group>

        {/* Draped Pancha / Dhoti waist skirt with traditional golden jari border */}
        <mesh position={[0, 0.88, 0]} castShadow>
          <cylinderGeometry args={[0.21, 0.25, 0.42, 16]} />
          <meshStandardMaterial color="#f5f0e2" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.69, 0]}>
          <cylinderGeometry args={[0.248, 0.252, 0.04, 16]} />
          <meshStandardMaterial color="#d49b27" metalness={0.25} roughness={0.5} />
        </mesh>

        {/* Tapered Torso — natural woven cotton terracotta/ochre kurta */}
        <mesh position={[0, 1.32, 0]} scale={[1.05, 1.0, 0.72]} castShadow>
          <capsuleGeometry args={[0.21, 0.4, 8, 16]} />
          <meshStandardMaterial color="#c95b2b" roughness={0.86} />
        </mesh>
        {/* Kurta collar */}
        <mesh position={[0, 1.66, 0.01]}>
          <cylinderGeometry args={[0.11, 0.13, 0.08, 12]} />
          <meshStandardMaterial color="#b34d22" roughness={0.86} />
        </mesh>
        {/* Draped cotton kanduva (shoulder towel) with subtle border */}
        <mesh position={[0.16, 1.44, 0.11]} rotation={[0.16, 0, -0.14]} castShadow>
          <boxGeometry args={[0.13, 0.56, 0.04]} />
          <meshStandardMaterial color="#efe4c4" roughness={0.9} />
        </mesh>
        <mesh position={[0.16, 1.19, 0.155]} rotation={[0.16, 0, -0.14]}>
          <boxGeometry args={[0.132, 0.045, 0.042]} />
          <meshStandardMaterial color="#c88a1e" />
        </mesh>

        {/* Natural Neck */}
        <mesh position={[0, 1.72, 0]} castShadow>
          <cylinderGeometry args={[0.072, 0.086, 0.16, 12]} />
          <meshStandardMaterial color="#a66d43" roughness={0.72} />
        </mesh>

        {/* Sculpted realistic Head (1:7.5 proportion) */}
        <group position={[0, 1.9, 0]}>
          <mesh scale={[0.92, 1.08, 0.96]} castShadow>
            <sphereGeometry args={[0.165, 18, 18]} />
            <meshStandardMaterial color="#a96e43" roughness={0.7} />
          </mesh>
          {/* Ears */}
          <mesh position={[-0.148, -0.01, 0]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshStandardMaterial color="#9a6239" roughness={0.72} />
          </mesh>
          <mesh position={[0.148, -0.01, 0]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshStandardMaterial color="#9a6239" roughness={0.72} />
          </mesh>
          {/* Nose */}
          <mesh position={[0, -0.02, 0.158]}>
            <coneGeometry args={[0.024, 0.06, 6]} />
            <meshStandardMaterial color="#9d633a" roughness={0.72} />
          </mesh>
          {/* Hair & neatly tied cream cotton headwrap (tala-paga) */}
          <mesh position={[0, 0.055, -0.02]} scale={[0.98, 0.92, 1.02]} castShadow>
            <sphereGeometry args={[0.155, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color="#1f1611" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.095, -0.01]} rotation={[0.1, 0, 0]} castShadow>
            <torusGeometry args={[0.135, 0.045, 10, 18]} />
            <meshStandardMaterial color="#f0e6cf" roughness={0.9} />
          </mesh>
          <mesh position={[0.08, 0.085, 0.12]} rotation={[0.25, 0.3, -0.5]}>
            <boxGeometry args={[0.11, 0.04, 0.035]} />
            <meshStandardMaterial color="#d49b27" roughness={0.85} />
          </mesh>
          {/* Natural eyes & mustache */}
          <mesh position={[-0.055, 0.01, 0.145]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshStandardMaterial color="#1b120c" />
          </mesh>
          <mesh position={[0.055, 0.01, 0.145]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshStandardMaterial color="#1b120c" />
          </mesh>
          <mesh position={[0, -0.06, 0.142]}>
            <boxGeometry args={[0.085, 0.02, 0.02]} />
            <meshStandardMaterial color="#1f1510" />
          </mesh>
        </group>

        {/* Left Arm (sleeve + forearm + hand) */}
        <group ref={leftArmRef} position={[-0.28, 1.56, 0]}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.068, 0.28, 10]} />
            <meshStandardMaterial color="#c95b2b" roughness={0.86} />
          </mesh>
          <mesh position={[0, -0.39, 0]} castShadow>
            <cylinderGeometry args={[0.062, 0.048, 0.3, 10]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.55, 0.01]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>
        </group>

        {/* Right Arm + Detailed Farming Tool */}
        <group ref={rightArmRef} position={[0.28, 1.56, 0]}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.068, 0.28, 10]} />
            <meshStandardMaterial color="#c95b2b" roughness={0.86} />
          </mesh>
          <mesh position={[0, -0.39, 0]} castShadow>
            <cylinderGeometry args={[0.062, 0.048, 0.3, 10]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>
          <mesh position={[0, -0.55, 0.01]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#a66d43" roughness={0.72} />
          </mesh>

          {selectedTool === 'hoe' && (
            <group position={[0, -0.52, 0.28]} rotation={[0.92, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.022, 0.026, 1.05, 8]} />
                <meshStandardMaterial color="#6a4223" roughness={0.88} />
              </mesh>
              <mesh position={[0, 0.5, 0.13]} castShadow>
                <boxGeometry args={[0.2, 0.04, 0.26]} />
                <meshStandardMaterial color="#64748b" metalness={0.75} roughness={0.32} />
              </mesh>
            </group>
          )}
          {selectedTool === 'water' && (
            <group position={[0, -0.48, 0.26]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.13, 0.16, 0.32, 12]} />
                <meshStandardMaterial color="#b9893d" metalness={0.55} roughness={0.34} />
              </mesh>
              <mesh position={[0, 0.04, 0.19]} rotation={[1.08, 0, 0]}>
                <cylinderGeometry args={[0.026, 0.048, 0.28, 8]} />
                <meshStandardMaterial color="#a67930" metalness={0.55} roughness={0.34} />
              </mesh>
            </group>
          )}
          {selectedTool === 'seed' && (
            <mesh position={[0, -0.52, 0.16]} castShadow>
              <sphereGeometry args={[0.13, 10, 10]} />
              <meshStandardMaterial color="#b78c54" roughness={0.95} />
            </mesh>
          )}
        </group>
      </group>

      {/* Subtle ambient contact shadow */}
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.48, 18]} />
        <meshBasicMaterial color="#1a1108" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
