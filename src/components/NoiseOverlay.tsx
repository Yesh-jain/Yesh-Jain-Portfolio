"use client";

import React from "react";

export default function NoiseOverlay() {
  return (
    <div className="noise-bg">
      <svg viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-35">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
