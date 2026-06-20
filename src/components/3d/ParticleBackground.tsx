"use client";

import React, { useRef, useMemo } from "react";
import { Points as ThreePoints } from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

function ParticlesContent() {
  const refWhite = useRef<ThreePoints>(null);
  const refRed = useRef<ThreePoints>(null);

  // Generate 1200 random coordinates for white particles (held static as a reference grid)
  const whitePositions = useMemo(() => {
    const arr = new Float32Array(3600); // 1200 points
    for (let i = 0; i < 1200; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 2.2;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  // Generate 400 random coordinates for red particles (held static as a reference grid)
  const redPositions = useMemo(() => {
    const arr = new Float32Array(1200); // 400 points
    for (let i = 0; i < 400; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 2.2;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    // Project pointer coordinates to world-space bounds
    const mouseX = state.pointer.x * 2.8;
    const mouseY = state.pointer.y * 1.8;

    // 1. White Particles simulation
    if (refWhite.current) {
      // Gentle background rotation
      refWhite.current.rotation.x -= delta * 0.015;
      refWhite.current.rotation.y -= delta * 0.025;

      const positions = refWhite.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < 1200; i++) {
        const i3 = i * 3;
        let x = positions[i3];
        let y = positions[i3 + 1];
        let z = positions[i3 + 2];

        // Anchor references
        const ox = whitePositions[i3];
        const oy = whitePositions[i3 + 1];
        const oz = whitePositions[i3 + 2];

        const dx = x - mouseX;
        const dy = y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Repel swirl radius
        const repelRadius = 0.9;
        if (dist < repelRadius && dist > 0.01) {
          const force = (repelRadius - dist) * 0.16;
          const angle = Math.atan2(dy, dx);

          // Add swirl component to make particles curve away from cursor
          const swirlX = -Math.sin(angle) * force * 0.45;
          const swirlY = Math.cos(angle) * force * 0.45;

          x += (dx / dist) * force + swirlX;
          y += (dy / dist) * force + swirlY;
        }

        // Return to anchor grid force
        x += (ox - x) * 0.06;
        y += (oy - y) * 0.06;
        z += (oz - z) * 0.06;

        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;
      }
      refWhite.current.geometry.attributes.position.needsUpdate = true;
    }

    // 2. Red Particles simulation (different speed and radius for layered depth)
    if (refRed.current) {
      refRed.current.rotation.x += delta * 0.01;
      refRed.current.rotation.y += delta * 0.02;

      const positions = refRed.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < 400; i++) {
        const i3 = i * 3;
        let x = positions[i3];
        let y = positions[i3 + 1];
        let z = positions[i3 + 2];

        const ox = redPositions[i3];
        const oy = redPositions[i3 + 1];
        const oz = redPositions[i3 + 2];

        const dx = x - mouseX;
        const dy = y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const repelRadius = 0.7;
        if (dist < repelRadius && dist > 0.01) {
          const force = (repelRadius - dist) * 0.22;
          const angle = Math.atan2(dy, dx);

          // Swirl in opposite direction
          const swirlX = Math.sin(angle) * force * 0.4;
          const swirlY = -Math.cos(angle) * force * 0.4;

          x += (dx / dist) * force + swirlX;
          y += (dy / dist) * force + swirlY;
        }

        x += (ox - x) * 0.06;
        y += (oy - y) * 0.06;
        z += (oz - z) * 0.06;

        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;
      }
      refRed.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* White particles */}
      <Points ref={refWhite} positions={whitePositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.012}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.35}
        />
      </Points>

      {/* Red particles */}
      <Points ref={refRed} positions={redPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ff3333"
          size={0.016}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.55}
        />
      </Points>
    </group>
  );
}

export default function ParticleBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-black pointer-events-none select-none">
      <Canvas camera={{ position: [0, 0, 1.2] }} gl={{ alpha: true }}>
        <ParticlesContent />
      </Canvas>
    </div>
  );
}
