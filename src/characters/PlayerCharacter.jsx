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
      const t = performance.now() * 0.00018;
      const radius = 36;
      camera.position.set(Math.sin(t) * radius, 17, Math.cos(t) * radius - 4);
      camera.lookAt(0, 1.5, 0);
      return;
    }

    // Grand Ending showcase orbit
    if (state.screen === 'ending') {
      const t = performance.now() * 0.00028;
      camera.position.set(18 + Math.sin(t) * 24, 13, -12 + Math.cos(t) * 24);
      camera.lookAt(18, 2.2, -13);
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

      // Camera-relative movement direction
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

    // Character placement & animations
    if (groupRef.current) {
      groupRef.current.position.set(posRef.current.x, 0, posRef.current.z);
      groupRef.current.rotation.y = rotRef.current;
    }

    const t = performance.now() * (running ? 0.014 : 0.0095);
    const legSwing = isMoving ? Math.sin(t) * (running ? 0.72 : 0.48) : 0;
    if (leftLegRef.current) leftLegRef.current.rotation.x = legSwing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -legSwing;
    if (leftArmRef.current) leftArmRef.current.rotation.x = -legSwing * 0.7;
    if (rightArmRef.current) {
      swingRef.current = Math.max(0, swingRef.current - dt * 4);
      rightArmRef.current.rotation.x = legSwing * 0.6 - swingRef.current * 1.1;
    }
    if (bodyRef.current) {
      bodyRef.current.position.y = isMoving ? Math.abs(Math.sin(t)) * 0.12 : Math.sin(performance.now() * 0.003) * 0.03;
    }

    // Smooth third-person camera follow
    const camYaw = cameraYawRef.current;
    const camPitch = cameraPitchRef.current;
    const camDist = cameraDistRef.current;
    const desiredCamX = posRef.current.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
    const desiredCamY = 1.8 + Math.sin(camPitch) * camDist;
    const desiredCamZ = posRef.current.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;

    camera.position.lerp(new THREE.Vector3(desiredCamX, desiredCamY, desiredCamZ), Math.min(1, dt * 8));
    camera.lookAt(posRef.current.x, 1.35, posRef.current.z);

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

  return (
    <group ref={groupRef} position={[-13.5, 0, 9.8]}>
      <group ref={bodyRef}>
        {/* Legs / Traditional Dhoti */}
        <group ref={leftLegRef} position={[-0.18, 0.72, 0]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <boxGeometry args={[0.24, 0.68, 0.24]} />
            <meshStandardMaterial color="#fff9ec" />
          </mesh>
          <mesh position={[0, -0.66, 0.06]} castShadow>
            <boxGeometry args={[0.22, 0.14, 0.32]} />
            <meshStandardMaterial color="#6b3f1d" />
          </mesh>
        </group>

        <group ref={rightLegRef} position={[0.18, 0.72, 0]}>
          <mesh position={[0, -0.34, 0]} castShadow>
            <boxGeometry args={[0.24, 0.68, 0.24]} />
            <meshStandardMaterial color="#fff9ec" />
          </mesh>
          <mesh position={[0, -0.66, 0.06]} castShadow>
            <boxGeometry args={[0.22, 0.14, 0.32]} />
            <meshStandardMaterial color="#6b3f1d" />
          </mesh>
        </group>

        {/* Torso / Kurta with festive golden border */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <boxGeometry args={[0.66, 0.78, 0.42]} />
          <meshStandardMaterial color="#e86f23" />
        </mesh>
        {/* Kanduva (shoulder scarf) */}
        <mesh position={[0.24, 1.32, 0.22]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[0.16, 0.65, 0.08]} />
          <meshStandardMaterial color="#fef08a" />
        </mesh>

        {/* Head */}
        <mesh position={[0, 1.84, 0]} castShadow>
          <sphereGeometry args={[0.3, 14, 14]} />
          <meshStandardMaterial color="#be7e4a" />
        </mesh>
        {/* Hair & Traditional Headwrap */}
        <mesh position={[0, 2.02, -0.02]} castShadow>
          <cylinderGeometry args={[0.31, 0.29, 0.18, 14]} />
          <meshStandardMaterial color="#fef3c7" />
        </mesh>
        <mesh position={[0.16, 2.02, 0.2]} rotation={[0.2, 0, -0.4]}>
          <boxGeometry args={[0.24, 0.1, 0.1]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        {/* Expressive eyes */}
        <mesh position={[-0.1, 1.86, 0.26]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#1f140d" />
        </mesh>
        <mesh position={[0.1, 1.86, 0.26]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#1f140d" />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.44, 1.4, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.2, 0.62, 0.2]} />
            <meshStandardMaterial color="#be7e4a" />
          </mesh>
        </group>

        {/* Right Arm + Held Tool */}
        <group ref={rightArmRef} position={[0.44, 1.4, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <boxGeometry args={[0.2, 0.62, 0.2]} />
            <meshStandardMaterial color="#be7e4a" />
          </mesh>
          {selectedTool === 'hoe' && (
            <group position={[0, -0.52, 0.28]} rotation={[0.8, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.035, 0.035, 0.9, 6]} />
                <meshStandardMaterial color="#6d4323" />
              </mesh>
              <mesh position={[0, 0.42, 0.14]}>
                <boxGeometry args={[0.24, 0.08, 0.28]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.35} />
              </mesh>
            </group>
          )}
          {selectedTool === 'water' && (
            <group position={[0, -0.5, 0.28]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.15, 0.18, 0.34, 8]} />
                <meshStandardMaterial color="#0ea5e9" />
              </mesh>
              <mesh position={[0, 0.05, 0.2]} rotation={[1.1, 0, 0]}>
                <cylinderGeometry args={[0.04, 0.06, 0.26, 6]} />
                <meshStandardMaterial color="#0284c7" />
              </mesh>
            </group>
          )}
          {selectedTool === 'seed' && (
            <mesh position={[0, -0.5, 0.22]}>
              <sphereGeometry args={[0.16, 8, 8]} />
              <meshStandardMaterial color="#d4a056" />
            </mesh>
          )}
        </group>
      </group>

      {/* Soft ground shadow disc */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.62, 16]} />
        <meshBasicMaterial color="#1f140a" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
