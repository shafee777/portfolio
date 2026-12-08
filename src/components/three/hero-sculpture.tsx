"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Abstract orbital prism & geodesic rig representing AERIS's spatial and
 * kinetic engineering discipline. Reacts subtly to pointer movement.
 */
export function HeroSculpture() {
  const rigRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  const wireMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#C7B8FF"),
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      }),
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const rig = rigRef.current;
    const outer = outerRingRef.current;
    const inner = innerCoreRef.current;

    if (rig) {
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.36;
      rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, targetX, 0.05);
      rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, targetY, 0.05);
    }

    if (outer) {
      outer.rotation.z += delta * 0.14;
      outer.rotation.x += delta * 0.08;
    }

    if (inner) {
      inner.rotation.y -= delta * 0.22;
      inner.rotation.x += delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#C7B8FF" />
      <directionalLight position={[4, 5, 4]} intensity={2.1} color="#526BFF" />
      <directionalLight position={[-4, -3, 2]} intensity={1.6} color="#9475FF" />
      <pointLight position={[0, 0, 3]} intensity={1.4} color="#F5F4F0" distance={10} />

      <group ref={rigRef}>
        <Float
          speed={reducedMotion ? 0 : 1.4}
          rotationIntensity={reducedMotion ? 0 : 0.25}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          {/* Primary sculpted metallic-cobalt torus knot */}
          <mesh ref={innerCoreRef}>
            <torusKnotGeometry args={[1.05, 0.28, 180, 28, 2, 3]} />
            <meshPhysicalMaterial
              color="#111B35"
              emissive="#526BFF"
              emissiveIntensity={0.28}
              metalness={0.78}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
              iridescence={0.85}
              iridescenceIOR={1.4}
            />
          </mesh>

          {/* Outer precision geodesic wireframe envelope */}
          <mesh ref={outerRingRef} material={wireMaterial}>
            <icosahedronGeometry args={[1.95, 1]} />
          </mesh>

          {/* Equatorial electric-blue orbital ring */}
          <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
            <torusGeometry args={[2.25, 0.014, 16, 120]} />
            <meshBasicMaterial color="#526BFF" transparent opacity={0.65} />
          </mesh>

          {/* Secondary violet orbital ring */}
          <mesh rotation={[-Math.PI / 3.2, -0.45, 0.2]}>
            <torusGeometry args={[2.55, 0.01, 16, 120]} />
            <meshBasicMaterial color="#9475FF" transparent opacity={0.45} />
          </mesh>
        </Float>
      </group>

      <Sparkles
        count={42}
        scale={[6.5, 5.5, 4]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.25}
        opacity={0.55}
        color="#C7B8FF"
      />
    </>
  );
}
