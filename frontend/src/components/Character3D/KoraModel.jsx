import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { characterStageState } from '../../animations/gsapConfig';

/**
 * Procedural 3D Mascot "Kora"
 * Built with soft sculptural geometry, velvety physical sheen materials,
 * cursor-following eyes/head, blinking, 6 expressive states, and floating props.
 */
export default function KoraModel({
  pointerRef,
  reducedMotion = false,
  mode = 'stage', // 'stage' | 'inline' | 'preview'
  overrideExpression = null,
}) {
  const rootRef = useRef();
  const bodyGroupRef = useRef();
  const headGroupRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();
  const eyesGroupRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftBrowRef = useRef();
  const rightBrowRef = useRef();
  const smileRef = useRef();
  const openMouthRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftFootRef = useRef();
  const rightFootRef = useRef();
  const haloRef = useRef();
  const gemRef = useRef();
  const orb1Ref = useRef();
  const orb2Ref = useRef();
  const thoughtGroupRef = useRef();
  const celebrationGroupRef = useRef();

  // Internal animation state refs to avoid allocations in useFrame
  const animState = useRef({
    blinkTimer: 2.4,
    blinkProgress: 0,
    spinOffset: 0,
    impulse: 0,
    hoverImpulse: 0,
    prevX: 0,
    prevY: 0,
  });

  // Shared memoized materials for high performance and cohesive studio palette
  const materials = useMemo(() => {
    return {
      coralBody: new THREE.MeshPhysicalMaterial({
        color: '#EA5148',
        roughness: 0.45,
        metalness: 0.02,
        sheen: 0.9,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color('#FFD2C7'),
        clearcoat: 0.16,
        clearcoatRoughness: 0.45,
      }),
      peachAccent: new THREE.MeshPhysicalMaterial({
        color: '#F7C5B4',
        roughness: 0.38,
        metalness: 0.03,
        sheen: 0.7,
        sheenColor: new THREE.Color('#FFF9F5'),
        clearcoat: 0.2,
      }),
      creamBelly: new THREE.MeshPhysicalMaterial({
        color: '#FFF9F5',
        roughness: 0.52,
        metalness: 0.01,
        sheen: 0.65,
        sheenColor: new THREE.Color('#FFFFFF'),
      }),
      blushCheek: new THREE.MeshStandardMaterial({
        color: '#F16C5D',
        emissive: '#EA5148',
        emissiveIntensity: 0.22,
        roughness: 0.6,
      }),
      espressoEye: new THREE.MeshPhysicalMaterial({
        color: '#231A18',
        roughness: 0.12,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
      catchlight: new THREE.MeshBasicMaterial({
        color: '#FFFFFF',
      }),
      propGoldPeach: new THREE.MeshPhysicalMaterial({
        color: '#F7B7A3',
        roughness: 0.22,
        metalness: 0.18,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15,
      }),
      propCoralGloss: new THREE.MeshPhysicalMaterial({
        color: '#F16C5D',
        roughness: 0.18,
        metalness: 0.12,
        clearcoat: 0.9,
      }),
      propCream: new THREE.MeshPhysicalMaterial({
        color: '#FFF9F5',
        roughness: 0.24,
        metalness: 0.05,
        clearcoat: 0.65,
      }),
    };
  }, []);

  // Dispose Three.js materials cleanly on unmount
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    if (!rootRef.current || !bodyGroupRef.current || !headGroupRef.current) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const expr = overrideExpression || characterStageState.expression || 'idle';
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;

    // 1. Root position, scale & scroll choreography (viewport-clamped so Kora never clips)
    if (mode === 'stage') {
      const damp = reducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
      const maxX = Math.max(1.2, state.viewport.width * 0.34);
      const clampedTargetX = THREE.MathUtils.clamp(characterStageState.targetX, -maxX, maxX);

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        clampedTargetX,
        damp
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        characterStageState.targetY,
        damp
      );
      rootRef.current.position.z = THREE.MathUtils.lerp(
        rootRef.current.position.z,
        characterStageState.targetZ,
        damp
      );

      const targetS = characterStageState.targetScale + characterStageState.hoverBoost * 0.06;
      const nextScale = THREE.MathUtils.lerp(rootRef.current.scale.x, targetS, damp);
      rootRef.current.scale.setScalar(nextScale);
    } else {
      rootRef.current.position.set(0, -0.05, 0);
      const inlineScale = mode === 'preview' ? 1.05 : 1.02;
      rootRef.current.scale.setScalar(inlineScale);
    }

    // Consume poke spin & realtime expression-switch hop impulse
    if (characterStageState.pokeSpin > 0.5) {
      animState.current.spinOffset += Math.PI * 2;
      characterStageState.pokeSpin = 0;
    }
    if (characterStageState.expressionImpulse > 0.01) {
      animState.current.impulse = Math.max(
        animState.current.impulse,
        characterStageState.expressionImpulse
      );
      characterStageState.expressionImpulse = 0;
    }
    animState.current.spinOffset = THREE.MathUtils.lerp(
      animState.current.spinOffset,
      0,
      1 - Math.exp(-6.5 * dt)
    );
    animState.current.impulse = THREE.MathUtils.lerp(
      animState.current.impulse,
      0,
      1 - Math.exp(-7.5 * dt)
    );

    // 2. Organic idle floating, breathing & realtime reaction hop
    const floatSpeed = expr === 'excited' || expr === 'celebrating' ? 3.2 : 1.7;
    const floatAmp = reducedMotion ? 0 : expr === 'celebrating' ? 0.14 : expr === 'excited' ? 0.11 : 0.075;
    const impulseHop = reducedMotion ? 0 : Math.sin(animState.current.impulse * Math.PI) * 0.24;
    const floatY = Math.sin(t * floatSpeed) * floatAmp + impulseHop;
    const breathScale = reducedMotion ? 1 : 1 + Math.sin(t * 2.2) * 0.022;
    const squash = reducedMotion ? 0 : Math.sin(animState.current.impulse * Math.PI) * 0.09;

    bodyGroupRef.current.position.y = floatY;
    bodyGroupRef.current.scale.set(
      1 + (1 - breathScale) * 0.4 - squash * 0.5,
      breathScale + squash,
      1 + (1 - breathScale) * 0.4 - squash * 0.5
    );

    // Subtle velocity lean from stage movement
    const vx = rootRef.current.position.x - animState.current.prevX;
    animState.current.prevX = rootRef.current.position.x;
    const leanZ = reducedMotion ? 0 : THREE.MathUtils.clamp(-vx * 2.2, -0.25, 0.25);

    const baseRotY = mode === 'stage' ? characterStageState.targetRotY : -0.15;
    const baseRotX = mode === 'stage' ? characterStageState.targetRotX : 0.02;

    // Cursor-responsive body & head tracking
    const cursorYaw = reducedMotion ? 0 : px * 0.32;
    const cursorPitch = reducedMotion ? 0 : -py * 0.18;

    bodyGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      bodyGroupRef.current.rotation.y,
      baseRotY + cursorYaw * 0.45 + animState.current.spinOffset,
      1 - Math.exp(-7 * dt)
    );
    bodyGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      bodyGroupRef.current.rotation.x,
      baseRotX + cursorPitch * 0.35,
      1 - Math.exp(-7 * dt)
    );
    bodyGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      bodyGroupRef.current.rotation.z,
      leanZ + (expr === 'curious' ? 0.09 : 0),
      1 - Math.exp(-6 * dt)
    );

    // Head secondary follow-through
    const headTiltZ =
      expr === 'curious'
        ? 0.16
        : expr === 'thinking'
          ? -0.12
          : expr === 'greeting'
            ? Math.sin(t * 2.5) * 0.06
            : Math.sin(t * 1.1) * 0.03;

    headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      headGroupRef.current.rotation.y,
      cursorYaw * 0.65,
      1 - Math.exp(-9 * dt)
    );
    headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      headGroupRef.current.rotation.x,
      cursorPitch * 0.65 + (expr === 'thinking' ? -0.1 : 0),
      1 - Math.exp(-9 * dt)
    );
    headGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      headGroupRef.current.rotation.z,
      reducedMotion ? 0 : headTiltZ,
      1 - Math.exp(-6 * dt)
    );

    // 3. Plush ears secondary bounce
    if (leftEarRef.current && rightEarRef.current) {
      const earBob = reducedMotion ? 0 : Math.sin(t * 3.1 - 0.6) * 0.08;
      const excitedEar = expr === 'excited' || expr === 'celebrating' ? 0.14 : 0;
      leftEarRef.current.rotation.z = 0.28 + earBob + excitedEar;
      rightEarRef.current.rotation.z = -0.28 - earBob - excitedEar;
    }

    // 4. Blinking & eye cursor tracking
    animState.current.blinkTimer -= dt;
    if (animState.current.blinkTimer <= 0) {
      animState.current.blinkProgress = 1;
      animState.current.blinkTimer = 2.8 + Math.random() * 2.2;
    }
    if (animState.current.blinkProgress > 0) {
      animState.current.blinkProgress = Math.max(0, animState.current.blinkProgress - dt * 6.5);
    }

    const blinkCurve =
      animState.current.blinkProgress > 0
        ? Math.abs(Math.cos(animState.current.blinkProgress * Math.PI))
        : 1;

    const celebrateSquint = expr === 'celebrating' ? 0.28 : 1;
    const excitedWide = expr === 'excited' ? 1.14 : 1;
    const eyeScaleY = Math.max(0.08, blinkCurve * celebrateSquint * excitedWide);

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = eyeScaleY;
      rightEyeRef.current.scale.y = eyeScaleY;
    }

    if (eyesGroupRef.current) {
      const lookX =
        expr === 'thinking' ? 0.045 : reducedMotion ? 0 : THREE.MathUtils.clamp(px * 0.05, -0.05, 0.05);
      const lookY =
        expr === 'thinking' ? 0.04 : reducedMotion ? 0 : THREE.MathUtils.clamp(py * 0.04, -0.04, 0.04);
      eyesGroupRef.current.position.x = THREE.MathUtils.lerp(eyesGroupRef.current.position.x, lookX, 0.2);
      eyesGroupRef.current.position.y = THREE.MathUtils.lerp(
        eyesGroupRef.current.position.y,
        0.04 + lookY,
        0.2
      );
    }

    // 5. Eyebrows expression morph
    if (leftBrowRef.current && rightBrowRef.current) {
      let lY = 0.24;
      let rY = 0.24;
      let lRot = 0.08;
      let rRot = -0.08;
      if (expr === 'curious') {
        lY = 0.28;
        rY = 0.22;
        lRot = 0.22;
        rRot = 0.04;
      } else if (expr === 'excited' || expr === 'celebrating') {
        lY = 0.29;
        rY = 0.29;
        lRot = 0.2;
        rRot = -0.2;
      } else if (expr === 'thinking') {
        lY = 0.23;
        rY = 0.26;
        lRot = -0.18;
        rRot = 0.14;
      }
      leftBrowRef.current.position.y = THREE.MathUtils.lerp(leftBrowRef.current.position.y, lY, 0.15);
      rightBrowRef.current.position.y = THREE.MathUtils.lerp(rightBrowRef.current.position.y, rY, 0.15);
      leftBrowRef.current.rotation.z = THREE.MathUtils.lerp(leftBrowRef.current.rotation.z, lRot, 0.15);
      rightBrowRef.current.rotation.z = THREE.MathUtils.lerp(rightBrowRef.current.rotation.z, rRot, 0.15);
    }

    // 6. Mouth expression visibility
    if (smileRef.current && openMouthRef.current) {
      const showOpen = expr === 'excited' || expr === 'curious' || expr === 'celebrating';
      smileRef.current.visible = !showOpen;
      openMouthRef.current.visible = showOpen;
      if (showOpen) {
        const openScale = expr === 'curious' ? 0.72 : 1.08;
        openMouthRef.current.scale.set(
          expr === 'curious' ? 0.75 : 1.2,
          openScale,
          1
        );
      }
    }

    // 7. Expressive Arms & Feet
    if (leftArmRef.current && rightArmRef.current) {
      let lZ = 0.45 + (reducedMotion ? 0 : Math.sin(t * 2) * 0.06);
      let rZ = -0.45 - (reducedMotion ? 0 : Math.sin(t * 2) * 0.06);
      let rX = 0;

      if (expr === 'greeting') {
        rZ = -2.25 + (reducedMotion ? 0 : Math.sin(t * 6.5) * 0.28);
        rX = 0.25;
      } else if (expr === 'celebrating') {
        lZ = 2.2 + (reducedMotion ? 0 : Math.sin(t * 5.2) * 0.18);
        rZ = -2.2 - (reducedMotion ? 0 : Math.sin(t * 5.2) * 0.18);
      } else if (expr === 'excited') {
        lZ = 1.15 + (reducedMotion ? 0 : Math.sin(t * 7) * 0.22);
        rZ = -1.15 - (reducedMotion ? 0 : Math.cos(t * 7) * 0.22);
      } else if (expr === 'thinking') {
        rZ = -1.45;
        rX = 0.68;
      }

      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, lZ, 0.12);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, rZ, 0.14);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, rX, 0.14);
    }

    if (leftFootRef.current && rightFootRef.current) {
      const kick = reducedMotion ? 0 : Math.sin(t * 2.4) * 0.08;
      leftFootRef.current.rotation.x = kick;
      rightFootRef.current.rotation.x = -kick;
    }

    // 8. Layered Floating Props
    if (haloRef.current) {
      haloRef.current.rotation.z = reducedMotion ? 0.35 : t * 0.45;
      haloRef.current.rotation.x = 1.15 + (reducedMotion ? 0 : Math.sin(t * 0.8) * 0.15);
      haloRef.current.position.x = px * -0.08;
    }

    if (gemRef.current) {
      gemRef.current.position.y = 0.72 + (reducedMotion ? 0 : Math.sin(t * 1.9 + 1) * 0.11);
      gemRef.current.rotation.y = reducedMotion ? 0.5 : t * 0.9;
      gemRef.current.rotation.x = reducedMotion ? 0.2 : Math.sin(t * 0.7) * 0.35;
    }

    if (orb1Ref.current && orb2Ref.current) {
      orb1Ref.current.position.y = -0.35 + (reducedMotion ? 0 : Math.sin(t * 2.1) * 0.1);
      orb2Ref.current.position.y = 0.48 + (reducedMotion ? 0 : Math.cos(t * 1.6) * 0.12);
    }

    if (thoughtGroupRef.current) {
      thoughtGroupRef.current.visible = expr === 'thinking';
      thoughtGroupRef.current.position.y = 1.05 + (reducedMotion ? 0 : Math.sin(t * 2.5) * 0.05);
    }

    if (celebrationGroupRef.current) {
      celebrationGroupRef.current.visible = expr === 'celebrating' || expr === 'excited';
      celebrationGroupRef.current.rotation.y = reducedMotion ? 0 : t * 1.3;
    }
  });

  return (
    <group ref={rootRef} dispose={null}>
      <group ref={bodyGroupRef}>
        {/* Torso / Plump Bean Body */}
        <mesh position={[0, -0.22, 0]} scale={[0.78, 0.76, 0.72]} material={materials.coralBody} castShadow>
          <sphereGeometry args={[0.72, 36, 36]} />
        </mesh>

        {/* Cream Belly Patch */}
        <mesh position={[0, -0.26, 0.34]} scale={[0.64, 0.62, 0.42]} material={materials.creamBelly}>
          <sphereGeometry args={[0.52, 28, 28]} />
        </mesh>

        {/* Soft Peach Neck Collar Accent */}
        <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.peachAccent}>
          <torusGeometry args={[0.37, 0.065, 16, 36]} />
        </mesh>

        {/* Head Assembly */}
        <group ref={headGroupRef} position={[0, 0.52, 0.02]}>
          {/* Main Rounded Head */}
          <mesh scale={[0.96, 0.84, 0.88]} material={materials.coralBody} castShadow>
            <sphereGeometry args={[0.64, 36, 36]} />
          </mesh>

          {/* Soft Cream Muzzle / Face Mask Subtle Highlight */}
          <mesh position={[0, -0.09, 0.42]} scale={[0.88, 0.58, 0.35]} material={materials.creamBelly}>
            <sphereGeometry args={[0.36, 28, 28]} />
          </mesh>

          {/* Left Plush Ear / Sprout */}
          <group ref={leftEarRef} position={[-0.36, 0.48, -0.04]} rotation={[0, 0, 0.28]}>
            <mesh position={[0, 0.14, 0]} material={materials.coralBody}>
              <capsuleGeometry args={[0.11, 0.22, 12, 20]} />
            </mesh>
            <mesh position={[0, 0.28, 0]} material={materials.peachAccent}>
              <sphereGeometry args={[0.105, 20, 20]} />
            </mesh>
          </group>

          {/* Right Plush Ear / Sprout */}
          <group ref={rightEarRef} position={[0.36, 0.48, -0.04]} rotation={[0, 0, -0.28]}>
            <mesh position={[0, 0.14, 0]} material={materials.coralBody}>
              <capsuleGeometry args={[0.11, 0.22, 12, 20]} />
            </mesh>
            <mesh position={[0, 0.28, 0]} material={materials.peachAccent}>
              <sphereGeometry args={[0.105, 20, 20]} />
            </mesh>
          </group>

          {/* Eyes Group (tracks cursor) */}
          <group ref={eyesGroupRef} position={[0, 0.04, 0.54]}>
            {/* Left Eye */}
            <group ref={leftEyeRef} position={[-0.2, 0, 0]}>
              <mesh scale={[0.92, 1.15, 0.7]} material={materials.espressoEye}>
                <sphereGeometry args={[0.088, 24, 24]} />
              </mesh>
              <mesh position={[0.025, 0.035, 0.056]} material={materials.catchlight}>
                <sphereGeometry args={[0.026, 12, 12]} />
              </mesh>
              <mesh position={[-0.02, -0.025, 0.054]} material={materials.catchlight}>
                <sphereGeometry args={[0.012, 10, 10]} />
              </mesh>
            </group>

            {/* Right Eye */}
            <group ref={rightEyeRef} position={[0.2, 0, 0]}>
              <mesh scale={[0.92, 1.15, 0.7]} material={materials.espressoEye}>
                <sphereGeometry args={[0.088, 24, 24]} />
              </mesh>
              <mesh position={[0.025, 0.035, 0.056]} material={materials.catchlight}>
                <sphereGeometry args={[0.026, 12, 12]} />
              </mesh>
              <mesh position={[-0.02, -0.025, 0.054]} material={materials.catchlight}>
                <sphereGeometry args={[0.012, 10, 10]} />
              </mesh>
            </group>
          </group>

          {/* Expressive Eyebrows */}
          <mesh
            ref={leftBrowRef}
            position={[-0.2, 0.24, 0.52]}
            rotation={[0, 0, Math.PI / 2 + 0.08]}
            material={materials.espressoEye}
          >
            <capsuleGeometry args={[0.022, 0.08, 8, 12]} />
          </mesh>
          <mesh
            ref={rightBrowRef}
            position={[0.2, 0.24, 0.52]}
            rotation={[0, 0, Math.PI / 2 - 0.08]}
            material={materials.espressoEye}
          >
            <capsuleGeometry args={[0.022, 0.08, 8, 12]} />
          </mesh>

          {/* Warm Blush Cheeks */}
          <mesh position={[-0.35, -0.08, 0.45]} scale={[1.25, 0.75, 0.5]} material={materials.blushCheek}>
            <sphereGeometry args={[0.09, 18, 18]} />
          </mesh>
          <mesh position={[0.35, -0.08, 0.45]} scale={[1.25, 0.75, 0.5]} material={materials.blushCheek}>
            <sphereGeometry args={[0.09, 18, 18]} />
          </mesh>

          {/* Friendly Smile Arc */}
          <mesh
            ref={smileRef}
            position={[0, -0.09, 0.55]}
            rotation={[0, 0, Math.PI + 0.4]}
            material={materials.espressoEye}
          >
            <torusGeometry args={[0.072, 0.018, 12, 24, Math.PI - 0.8]} />
          </mesh>

          {/* Open / Excited / Curious Mouth */}
          <mesh ref={openMouthRef} position={[0, -0.11, 0.545]} visible={false} material={materials.espressoEye}>
            <sphereGeometry args={[0.055, 18, 18]} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.56, -0.05, 0.04]} rotation={[0, 0, 0.45]}>
          <mesh position={[0, -0.16, 0]} material={materials.coralBody}>
            <capsuleGeometry args={[0.115, 0.22, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.32, 0]} material={materials.peachAccent}>
            <sphereGeometry args={[0.115, 18, 18]} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.56, -0.05, 0.04]} rotation={[0, 0, -0.45]}>
          <mesh position={[0, -0.16, 0]} material={materials.coralBody}>
            <capsuleGeometry args={[0.115, 0.22, 12, 18]} />
          </mesh>
          <mesh position={[0, -0.32, 0]} material={materials.peachAccent}>
            <sphereGeometry args={[0.115, 18, 18]} />
          </mesh>
        </group>

        {/* Left Foot */}
        <group ref={leftFootRef} position={[-0.24, -0.78, 0.08]}>
          <mesh scale={[0.9, 0.72, 1.3]} material={materials.espressoEye}>
            <sphereGeometry args={[0.145, 20, 20]} />
          </mesh>
        </group>

        {/* Right Foot */}
        <group ref={rightFootRef} position={[0.24, -0.78, 0.08]}>
          <mesh scale={[0.9, 0.72, 1.3]} material={materials.espressoEye}>
            <sphereGeometry args={[0.145, 20, 20]} />
          </mesh>
        </group>

        {/* Orbiting Studio Halo */}
        <mesh ref={haloRef} position={[0, 0.15, -0.12]} rotation={[1.15, 0.2, 0.35]} material={materials.propGoldPeach}>
          <torusGeometry args={[1.08, 0.028, 16, 64]} />
        </mesh>

        {/* Floating Code Crystal / Gem */}
        <mesh ref={gemRef} position={[0.96, 0.72, 0.22]} material={materials.propCoralGloss}>
          <octahedronGeometry args={[0.15, 0]} />
        </mesh>

        {/* Layered Floating Depth Orbs */}
        <mesh ref={orb1Ref} position={[-0.95, -0.35, 0.35]} material={materials.propCream}>
          <sphereGeometry args={[0.095, 20, 20]} />
        </mesh>
        <mesh ref={orb2Ref} position={[-0.78, 0.48, -0.38]} material={materials.propGoldPeach}>
          <sphereGeometry args={[0.13, 20, 20]} />
        </mesh>

        {/* Thinking Bubbles */}
        <group ref={thoughtGroupRef} position={[0.76, 1.05, 0.2]} visible={false}>
          <mesh position={[0, 0, 0]} material={materials.propCream}>
            <sphereGeometry args={[0.045, 14, 14]} />
          </mesh>
          <mesh position={[0.1, 0.13, 0]} material={materials.propCream}>
            <sphereGeometry args={[0.075, 14, 14]} />
          </mesh>
          <mesh position={[0.24, 0.28, 0]} material={materials.propCream}>
            <sphereGeometry args={[0.12, 16, 16]} />
          </mesh>
        </group>

        {/* Celebrating Orbiting Stars */}
        <group ref={celebrationGroupRef} position={[0, 0.45, 0]} visible={false}>
          <mesh position={[0.95, 0.55, 0.3]} material={materials.propGoldPeach}>
            <octahedronGeometry args={[0.08, 0]} />
          </mesh>
          <mesh position={[-0.95, 0.65, -0.25]} material={materials.propCream}>
            <octahedronGeometry args={[0.085, 0]} />
          </mesh>
          <mesh position={[0.15, 0.95, 0.65]} material={materials.propCoralGloss}>
            <octahedronGeometry args={[0.07, 0]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
