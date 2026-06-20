"use client";

import React, { useRef, useMemo } from "react";
import { Mesh } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

interface OrbProps {
  position: [number, number, number];
  scale: number;
  speed: number;
  color: string;
}

function FloatingOrb({ position, scale, speed, color }: OrbProps) {
  const ref = useRef<Mesh>(null);
  const initialPos = useMemo(() => position, [position]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.1 * speed;
      ref.current.rotation.y += delta * 0.14 * speed;

      // Inertia float matching mouse cursor coordinates
      const targetX = initialPos[0] + state.pointer.x * 0.25;
      const targetY = initialPos[1] + state.pointer.y * 0.25;
      ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
      ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
    }
  });

  return (
    <mesh ref={ref} position={initialPos}>
      {/* icosahedronGeometry with wireframe matches low-poly luxury aesthetic */}
      <icosahedronGeometry args={[scale, 2]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.12}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

export default function InteractiveSkillOrbs() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none select-none">
      <Canvas camera={{ position: [0, 0, 3] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.6}>
          {/* Multiple orbs distributed across the canvas area */}
          <FloatingOrb position={[-1.6, 0.8, -0.4]} scale={0.42} speed={1.2} color="#ffffff" />
          <FloatingOrb position={[1.5, -0.6, -0.2]} scale={0.48} speed={0.9} color="#888888" />
          <FloatingOrb position={[0, -1.3, -0.6]} scale={0.32} speed={1.4} color="#ffffff" />
          <FloatingOrb position={[-0.9, -0.7, 0.3]} scale={0.24} speed={1.7} color="#888888" />
          <FloatingOrb position={[1.3, 0.9, -0.1]} scale={0.36} speed={1.1} color="#ffffff" />
        </Float>
      </Canvas>
    </div>
  );
}
