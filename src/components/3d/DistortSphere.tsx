"use client";

import React, { useRef } from "react";
import { Mesh } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function DistortingSphereContent() {
  const ref = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      // Auto-rotation
      ref.current.rotation.x += delta * 0.1;
      ref.current.rotation.y += delta * 0.12;

      // Mouse displacement reaction
      const targetX = state.pointer.y * 0.3;
      const targetY = state.pointer.x * 0.3;
      ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.05;
      ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.05;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#ffffff"
        distort={0.35} // Distortion amplitude
        speed={2.2} // Animation speed
        roughness={0.15}
        metalness={0.9}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

export default function DistortSphere() {
  return (
    <div className="w-full h-[320px] md:h-[450px]">
      <Canvas camera={{ position: [0, 0, 2.2] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        {/* Cinematic lights matching dark luxury profile with a crimson touch */}
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#888888" />
        <pointLight position={[0, 10, 0]} intensity={0.8} color="#ffffff" />
        <spotLight position={[5, -5, 5]} intensity={2.5} color="#ff3333" penumbra={1} />
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
          <DistortingSphereContent />
        </Float>
      </Canvas>
    </div>
  );
}
