"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isCardInView = useInView(cardRef, { once: true, margin: "-100px" });

  // Track scroll of the entire experience section to drive the vertical line animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Animate the line length from 0 to 100%
  const lineLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-black py-24 px-6 md:px-12 scroll-section overflow-hidden"
    >
      <div className="max-w-4xl w-full flex flex-col gap-16 z-10 text-left">
        {/* Header */}
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-[0.4em] text-muted font-mono">
            {"// CAREER TRACK"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight">
            Professional Experience
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-12 items-start mt-6">
          {/* Left Column (Desktop Only): Company Info or empty space */}
          <div className="hidden md:flex flex-col items-end text-right gap-2 pt-2 pr-4">
            <span className="text-xl font-bold font-display text-white">Zidio Development</span>
            <span className="text-xs font-mono tracking-widest text-muted uppercase">Bhopal (Remote)</span>
            <span className="text-sm font-semibold font-sans text-white/80">Jun 2025 – Present</span>
          </div>

          {/* Center Column: Animated Line & Dot */}
          <div className="flex flex-col items-center justify-self-center h-full min-h-[350px] relative w-8">
            {/* Top Dot */}
            <div className="w-3.5 h-3.5 rounded-full bg-white border-4 border-black z-20 shadow-glow" />

            {/* Gray base timeline path */}
            <div className="absolute top-0 bottom-0 w-[1px] bg-white/10 z-0" />

            {/* White glowing animated active path */}
            <motion.div
              style={{ scaleY: lineLength }}
              className="absolute top-0 bottom-0 w-[1.5px] bg-white origin-top z-10 shadow-glow"
            />

            {/* Floating Pulsing Dot */}
            <motion.div
              style={{ top: useTransform(lineLength, (v) => `${v * 100}%`) }}
              className="absolute w-4 h-4 rounded-full bg-white border-2 border-black z-20 shadow-glow translate-y-[-50%] glow-pulse"
            />
          </div>

          {/* Right Column: Experience Card */}
          <div ref={cardRef} className="flex flex-col gap-4">
            {/* Mobile-Only Meta Info */}
            <div className="flex flex-col gap-1 md:hidden">
              <span className="text-lg font-bold font-display text-white">Zidio Development</span>
              <span className="text-xs font-mono tracking-widest text-muted uppercase">Java Developer Intern &middot; Jun 2025 – Present</span>
            </div>

            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isCardInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ type: "spring", stiffness: 100, damping: 22 }}
              className="glass-card p-6 md:p-8 border border-white/5 bg-black/40 backdrop-blur-md text-left flex flex-col gap-5 hover:border-white/15"
            >
              <div className="flex flex-col gap-1">
                <span className="text-xs font-mono tracking-wider text-white/40 uppercase">
                  ROLE & COMMITMENTS
                </span>
                <h3 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
                  Java Full Stack Developer Intern
                </h3>
              </div>

              {/* Highlights */}
              <div className="flex flex-col gap-3 font-sans text-xs md:text-sm font-light text-muted leading-relaxed">
                <div className="flex gap-2">
                  <span className="text-white/30 font-mono">&#8212;</span>
                  <p>
                    Developed a modular **User Management Dashboard** using the MERN stack with structured administrative privileges.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="text-white/30 font-mono">&#8212;</span>
                  <p>
                    Constructed secure RESTful APIs via Express.js & Node.js resulting in **40% backend query efficiency** improvements.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="text-white/30 font-mono">&#8212;</span>
                  <p>
                    Optimized frontend load states, resolving complex rendering bottle-necks to achieve **35% application latency reduction**.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="text-white/30 font-mono">&#8212;</span>
                  <p>
                    Maintained Git pipelines under continuous integration protocols with a **99% deployment success rate** and zero critical bugs.
                  </p>
                </div>
              </div>

              {/* Badges / Metrics */}
              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/5">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-white font-semibold uppercase tracking-wider shadow-glow">
                  +50% User Management
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-white font-semibold uppercase tracking-wider shadow-glow">
                  -35% Application Latency
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-white font-semibold uppercase tracking-wider shadow-glow">
                  99% Deployment Success
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
