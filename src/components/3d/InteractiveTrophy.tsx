"use client";

import React, { useRef } from "react";
import { Mesh } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";

function TrophyModelContent() {
  const crystalRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.4;
      crystalRef.current.rotation.x += delta * 0.25;
      
      // Mouse reaction displacement
      const targetX = state.pointer.y * 0.4;
      const targetY = state.pointer.x * 0.4;
      crystalRef.current.rotation.x += (targetX - crystalRef.current.rotation.x) * 0.08;
      crystalRef.current.rotation.y += (targetY - crystalRef.current.rotation.y) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.3;
      ringRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group>
      {/* 1. Floating Award Crystal (Octahedron) */}
      <mesh ref={crystalRef} position={[0, 0.2, 0]}>
        <octahedronGeometry args={[0.65, 0]} />
        <meshPhysicalMaterial
          color="#ff3333" // Crimson ruby theme matching personal style
          emissive="#220000"
          roughness={0.1}
          metalness={0.9}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.3} // Semi-translucent glass look
          thickness={0.8}
        />
      </mesh>

      {/* 2. Floating Orbit Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.0, 0.04, 8, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#555555"
          roughness={0.2}
          metalness={1.0}
        />
      </mesh>

      {/* 3. Base Platform */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.7, 0.8, 0.25, 32]} />
        <meshStandardMaterial
          color="#111111"
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>
      
      {/* Small accent platform ring */}
      <mesh position={[0, -0.75, 0]}>
        <torusGeometry args={[0.6, 0.03, 8, 32]} />
        <meshStandardMaterial
          color="#ff3333"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

export default function InteractiveTrophy() {
  return (
    <div className="w-full h-[220px] relative">
      <Canvas camera={{ position: [0, 0, 2.5] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#ff3333" />
        <pointLight position={[0, 2, 0]} intensity={1.5} color="#ff3333" />
        
        <Float speed={2.0} rotationIntensity={0.2} floatIntensity={0.4}>
          <TrophyModelContent />
        </Float>
        
        {/* Glowing floating sparkles rising around the trophy */}
        <Sparkles count={30} scale={2} size={2.5} speed={0.8} color="#ff3333" />
      </Canvas>
    </div>
  );
}
