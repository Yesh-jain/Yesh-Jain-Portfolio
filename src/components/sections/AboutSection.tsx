"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const DistortSphere = dynamic(() => import("../3d/DistortSphere"), {
  ssr: false,
});

function CountUp({ end, suffix = "", duration = 1.5 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const fps = 60;
    const totalFrames = duration * fps;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / fps);

    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const is3DInView = useInView(sectionRef, { margin: "200px" });
  const contentRef = useRef(null);
  const inView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full min-h-screen flex items-center justify-center bg-black py-20 px-6 md:px-12 scroll-section overflow-hidden"
    >
      {/* Container matching standard 1200px max-width layout */}
      <div
        ref={contentRef}
        className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10"
      >
        {/* Left: Bio & Stats */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }}
          transition={{ type: "spring", stiffness: 100, damping: 25 }}
          className="flex flex-col gap-6 text-left"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-muted font-mono">
            {"// IDENTITY & MISSION"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
            Engineering digital experiences at scale.
          </h2>
          <p className="text-sm md:text-base font-sans text-muted leading-relaxed font-light">
            Motivated Full Stack Developer with expertise in Java, Spring Boot, React.js, and MongoDB.
            Building scalable, user-centric applications at the intersection of software engineering and
            intelligent systems. Dedicated to clean architecture, modular design, and immersive user interaction.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/5">
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-bold font-display text-white mb-1">
                Fresher
              </span>
              <span className="text-xs uppercase tracking-wider text-muted font-mono">
                Experience Level
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-bold font-display text-white mb-1">
                <CountUp end={2} />
              </span>
              <span className="text-xs uppercase tracking-wider text-muted font-mono">
                Major Projects
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-bold font-display text-white mb-1">
                <CountUp end={1} />
              </span>
              <span className="text-xs uppercase tracking-wider text-muted font-mono">
                Internship
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold font-display text-white leading-tight mb-1 flex items-center h-9">
                National Semi-Finalist
              </span>
              <span className="text-xs uppercase tracking-wider text-muted font-mono">
                Tata Challenge 2024
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Glass 3D Mesh Card */}
        <motion.div
          initial={{ opacity: 0, rotateY: 90 }}
          animate={inView ? { opacity: 1, rotateY: 0 } : { opacity: 0, rotateY: 90 }}
          transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.15 }}
          className="perspective-1000 flex items-center justify-center origin-center"
        >
          <div className="w-full max-w-sm glass-card p-6 aspect-square flex flex-col items-center justify-center relative overflow-hidden group border border-white/10 hover:border-white/20 select-none">
            {/* Sphere canvas inside container */}
            <div className="absolute inset-0 z-0">
              {is3DInView && <DistortSphere />}
            </div>

            {/* Accent tags matching Linear styling */}
            <div className="absolute top-4 left-4 text-[9px] font-mono tracking-widest text-white/30 uppercase z-10">
              [ 3D Render: MeshDistort ]
            </div>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono tracking-widest text-white/30 uppercase z-10">
              [ React Three Fiber ]
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
