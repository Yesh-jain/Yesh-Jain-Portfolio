"use client";

import React, { useRef } from "react";
import { Mesh } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function TorusKnotContent() {
  const ref = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      // Auto-rotation
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.2;

      // Mouse react
      const targetX = state.pointer.y * 0.5;
      const targetY = state.pointer.x * 0.5;
      ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.04;
      ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.04;
    }
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[0.9, 0.3, 100, 12, 3, 4]} />
      <meshBasicMaterial
        color="#ffffff"
        wireframe
        transparent
        opacity={0.08}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function TorusKnotHero() {
  return (
    <div className="w-full h-full pointer-events-none select-none">
      <Canvas camera={{ position: [0, 0, 2.5] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.6}>
          <TorusKnotContent />
        </Float>
      </Canvas>
    </div>
  );
}
