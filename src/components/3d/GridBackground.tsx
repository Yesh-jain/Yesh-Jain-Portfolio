"use client";

import React, { useRef } from "react";
import { GridHelper } from "three";
import { Canvas, useFrame } from "@react-three/fiber";

function GridContent() {
  const ref = useRef<GridHelper>(null);

  useFrame((state) => {
    if (ref.current) {
      // Rotate and tilt plane based on pointer coordinates
      const targetRotationX = -Math.PI / 2.8 + state.pointer.y * 0.08;
      const targetRotationZ = state.pointer.x * 0.12;

      ref.current.rotation.x += (targetRotationX - ref.current.rotation.x) * 0.04;
      ref.current.rotation.z += (targetRotationZ - ref.current.rotation.z) * 0.04;
    }
  });

  return (
    <gridHelper
      ref={ref}
      args={[40, 40, "rgba(255,255,255,0.15)", "rgba(255,255,255,0.03)"]}
      position={[0, -1.2, 0]}
    />
  );
}

export default function GridBackground() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none select-none bg-black">
      <Canvas camera={{ position: [0, 0.8, 4], fov: 55 }} gl={{ alpha: true }}>
        {/* Fog creates depth by fading the grid lines into the background darkness */}
        <fog attach="fog" args={["#000000", 1.8, 5.0]} />
        <GridContent />
      </Canvas>
    </div>
  );
}
