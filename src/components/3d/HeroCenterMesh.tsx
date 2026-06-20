"use client";

import React, { useRef, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";

// Concentric multi-layer central 3D mesh component
function CenterMeshContent() {
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const distortMaterialRef = useRef<any>(null);

  // Pre-instantiated colors for garbage collection performance in useFrame
  const crimson = useMemo(() => new THREE.Color("#ff0033"), []);
  const gold = useMemo(() => new THREE.Color("#ffcc00"), []);
  const white = useMemo(() => new THREE.Color("#ffffff"), []);

  useFrame((state, delta) => {
    // 1. Central Glass Sphere Morphs and Color Shifts
    if (innerRef.current && distortMaterialRef.current) {
      // Rotation
      innerRef.current.rotation.y += delta * 0.08;
      innerRef.current.rotation.x += delta * 0.05;

      // Mouse react parallax on position
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.35;
      innerRef.current.position.x += (targetX - innerRef.current.position.x) * 0.05;
      innerRef.current.position.y += (targetY - innerRef.current.position.y) * 0.05;

      // Calculate distance from center cursor to interpolate parameters
      const dist = Math.sqrt(state.pointer.x * state.pointer.x + state.pointer.y * state.pointer.y);

      // Lerp distortion values based on mouse proximity
      const targetDistort = 0.22 + (1.0 - Math.min(dist, 1.0)) * 0.38;
      const targetSpeed = 1.8 + (1.0 - Math.min(dist, 1.0)) * 1.6;
      distortMaterialRef.current.distort = THREE.MathUtils.lerp(
        distortMaterialRef.current.distort,
        targetDistort,
        0.08
      );
      distortMaterialRef.current.speed = THREE.MathUtils.lerp(
        distortMaterialRef.current.speed,
        targetSpeed,
        0.08
      );

      // Multi-stage color interpolation:
      // dist near 0 -> white
      // dist near 0.4 -> gold
      // dist >= 1.0 -> crimson
      const targetColor = new THREE.Color();
      if (dist < 0.45) {
        const t = dist / 0.45;
        targetColor.lerpColors(white, gold, t);
      } else {
        const t = Math.min((dist - 0.45) / 0.55, 1.0);
        targetColor.lerpColors(gold, crimson, t);
      }

      // Smooth color transition
      distortMaterialRef.current.color.lerp(targetColor, 0.08);
      // Synchronize emissive color with a darker shade of the color
      distortMaterialRef.current.emissive.copy(distortMaterialRef.current.color).multiplyScalar(0.12);
    }

    // 2. Outer Concentric Wireframe Sphere rotates in opposite direction
    if (outerRef.current) {
      outerRef.current.rotation.y -= delta * 0.12;
      outerRef.current.rotation.x -= delta * 0.08;

      // Mouse react parallax (slower for depth)
      const targetOuterX = state.pointer.x * 0.2;
      const targetOuterY = state.pointer.y * 0.2;
      outerRef.current.position.x += (targetOuterX - outerRef.current.position.x) * 0.05;
      outerRef.current.position.y += (targetOuterY - outerRef.current.position.y) * 0.05;
    }
  });

  return (
    <group>
      {/* Concentric Layer 1: Inner Distorted Morphing Glass Sphere */}
      <mesh ref={innerRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.9, 64, 64]} />
        <MeshDistortMaterial
          ref={distortMaterialRef}
          color="#ff0033"
          emissive="#1a0005"
          distort={0.25}
          speed={2.0}
          roughness={0.15}
          metalness={0.9}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Concentric Layer 2: Outer Wireframe Rotating Dodecahedron */}
      <mesh ref={outerRef} position={[0, 0, 0]}>
        <dodecahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// Background Floating Debris / Orbs Component
interface DebrisProps {
  type: string;
  size: number[];
  pos: [number, number, number];
  scrollFactor: number;
  mouseFactor: number;
  speed: number;
}

function DebrisItem({ type, size, pos, scrollFactor, mouseFactor, speed }: DebrisProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;

    // Slow rotation
    ref.current.rotation.x += delta * speed * 0.4;
    ref.current.rotation.y += delta * speed * 0.7;

    // Float oscillation
    const time = state.clock.getElapsedTime();
    const floatOffset = Math.sin(time * speed + pos[0]) * 0.12;

    // Scroll parallax Y calculation
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const scrollParallax = scrollY * scrollFactor;

    // Target positions with mouse parallax and scroll parallax combined
    const targetX = pos[0] + state.pointer.x * mouseFactor;
    const targetY = pos[1] - scrollParallax + floatOffset + state.pointer.y * mouseFactor;

    // Smooth lerp
    ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
  });

  // Dynamically resolve Three.js geometries based on debris type
  const Geometry = useMemo(() => {
    switch (type) {
      case "torus":
        return <torusGeometry args={size as [number, number, number, number]} />;
      case "cone":
        return <coneGeometry args={size as [number, number, number]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={size as [number]} />;
      case "icosahedron":
        return <icosahedronGeometry args={size as [number]} />;
      case "sphere":
      default:
        return <sphereGeometry args={size as [number, number, number]} />;
    }
  }, [type, size]);

  return (
    <mesh ref={ref} position={pos}>
      {Geometry}
      <meshStandardMaterial
        color="#ffffff"
        emissive="#330005"
        roughness={0.2}
        metalness={0.8}
        wireframe={type === "torus" || type === "icosahedron"}
        transparent
        opacity={0.08}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroCenterMesh() {
  // Pre-configured background debris items
  const debrisList: DebrisProps[] = useMemo(
    () => [
      { type: "torus", size: [0.15, 0.04, 8, 24], pos: [-2.6, 1.8, -1.5], scrollFactor: 0.0025, mouseFactor: 0.35, speed: 0.35 },
      { type: "sphere", size: [0.08, 16, 16], pos: [2.2, 1.4, -2.0], scrollFactor: 0.0035, mouseFactor: 0.25, speed: 0.5 },
      { type: "cone", size: [0.1, 0.2, 4], pos: [-2.0, -1.3, -1.2], scrollFactor: 0.002, mouseFactor: 0.45, speed: 0.4 },
      { type: "dodecahedron", size: [0.12], pos: [2.5, -1.4, -1.8], scrollFactor: 0.003, mouseFactor: 0.4, speed: 0.3 },
      { type: "torus", size: [0.12, 0.03, 8, 24], pos: [1.4, 2.2, -1.0], scrollFactor: 0.004, mouseFactor: 0.18, speed: 0.6 },
      { type: "icosahedron", size: [0.09], pos: [-1.2, -2.4, -1.5], scrollFactor: 0.0022, mouseFactor: 0.3, speed: 0.45 }
    ],
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0">
      <Canvas camera={{ position: [0, 0, 2.5] }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        {/* Three-point professional cinematic setup */}
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#ff3333" />
        <pointLight position={[0, 4, 2]} intensity={0.6} color="#ffcc00" />
        
        {/* Upgraded Floating Concentric Sphere */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <CenterMeshContent />
        </Float>

        {/* Floating background debris */}
        {debrisList.map((item, idx) => (
          <DebrisItem key={idx} {...item} />
        ))}

        {/* Small floating specs in the center of the hero section */}
        <Sparkles count={35} scale={3.2} size={1.8} speed={0.4} color="#ff3333" />
      </Canvas>
    </div>
  );
}
