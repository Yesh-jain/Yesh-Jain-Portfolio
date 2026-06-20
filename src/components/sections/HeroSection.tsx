"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const HeroCenterMesh = dynamic(() => import("../3d/HeroCenterMesh"), {
  ssr: false,
});

const TorusKnotHero = dynamic(() => import("../3d/TorusKnotHero"), {
  ssr: false,
});

export default function HeroSection({ onExplore }: { onExplore: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { margin: "200px" });

  const [step, setStep] = useState<"intro" | "main">("intro");
  const [subtitleText, setSubtitleText] = useState("");
  const fullText = "Hey, I'm Yesh — welcome to my portfolio.";

  // Mouse-tracking glow state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Initial center position for ambient glow
    if (typeof window !== "undefined") {
      setMousePos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setSubtitleText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        // After typewriter completes, wait 2 seconds, then transition to main hero
        setTimeout(() => {
          setStep("main");
        }, 1500);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // Magnetic Button Logic
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    
    // Magnetic intensity distance scaling
    const deltaX = e.clientX - btnCenterX;
    const deltaY = e.clientY - btnCenterY;
    
    setButtonPos({ x: deltaX * 0.35, y: deltaY * 0.35 });
  };

  const handleMouseLeave = () => {
    setButtonPos({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-black scroll-section"
    >
      {/* Ambient Mouse-Tracking Color Gradient Glow */}
      <motion.div
        className="absolute w-[350px] h-[350px] md:w-[550px] md:h-[550px] rounded-full pointer-events-none z-0 blur-[110px]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          x: "-55%",
          y: "-55%",
          background: "radial-gradient(circle, rgba(255,51,51,0.12) 0%, rgba(255,204,0,0.06) 50%, rgba(0,0,0,0) 100%)",
        }}
        animate={{
          opacity: isHovered ? 1 : 0.5,
        }}
        transition={{ type: "spring", stiffness: 85, damping: 26, mass: 0.5 }}
      />

      {/* Center 3D Crystal Mesh */}
      {isInView && <HeroCenterMesh />}

      {/* 3D Wireframe Torus Knot in corner */}
      <div className="absolute right-0 bottom-0 w-[350px] h-[350px] md:w-[500px] md:h-[500px] pointer-events-none select-none opacity-40 z-0">
        {isInView && <TorusKnotHero />}
      </div>

      <AnimatePresence mode="wait">
        {step === "intro" ? (
          <motion.div
            key="intro"
            className="flex flex-col items-center gap-6 z-10 px-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }}
          >
            {/* Minimalist interactive SVG coder avatar */}
            <motion.div
              className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center rounded-full bg-white/5 border border-white/10 shadow-glow pointer-events-none relative overflow-hidden"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <svg
                width="64%"
                height="64%"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white"
              >
                <circle cx="50" cy="35" r="18" stroke="currentColor" strokeWidth="2.5" />
                <path d="M22 80 C22 62, 34 56, 50 56 C66 56, 78 62, 78 80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="43" cy="33" r="1.5" fill="currentColor" />
                <circle cx="57" cy="33" r="1.5" fill="currentColor" />
                <path d="M47 42 Q50 45 53 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {/* Inner ambient pulse */}
              <div className="absolute inset-0 bg-white/2 animate-pulse" />
            </motion.div>

            {/* Typewriter subtitle */}
            <h2 className="text-sm md:text-base font-mono text-muted tracking-widest text-center max-w-lg min-h-[24px]">
              {subtitleText}
              <motion.span
                className="inline-block w-1.5 h-4 bg-white ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              />
            </h2>
          </motion.div>
        ) : (
          <motion.div
            key="main"
            className="flex flex-col items-center text-center z-10 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Title: YESH JAIN letter stagger */}
            <h1 className="text-6xl sm:text-7xl md:text-9xl font-extrabold font-display tracking-tight text-white mb-2 select-none flex flex-wrap justify-center overflow-hidden py-2">
              {"YESH JAIN".split("").map((letter, idx) => (
                <motion.span
                  key={idx}
                  className="inline-block origin-bottom hover:text-brandRed transition-all duration-300 ease-out cursor-default hover:drop-shadow-[0_0_18px_rgba(255,51,51,0.85)] hover:scale-105"
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 25,
                    delay: idx * 0.05,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </h1>

            {/* Subtitles */}
            <motion.h2
              className="text-lg sm:text-2xl font-sans text-white/90 tracking-widest uppercase font-semibold mb-3 select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              className="text-xs sm:text-sm font-sans text-muted tracking-[0.3em] font-medium uppercase mb-10 select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
            >
              Java &middot; Spring Boot &middot; MERN &middot; Three.js
            </motion.p>

            {/* CTA Button with magnetic effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, type: "spring", stiffness: 120, damping: 20 }}
            >
              <motion.button
                ref={buttonRef}
                onClick={onExplore}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{ x: buttonPos.x, y: buttonPos.y }}
                transition={{ type: "spring", stiffness: 150, damping: 15 }}
                className="relative bg-white text-black font-semibold text-xs sm:text-sm tracking-widest uppercase px-8 py-4 rounded-full transition-all border border-white hover:bg-black hover:text-white hover:border-brandRed shadow-glow hover:shadow-glow-red interactive-element"
              >
                View My Work &darr;
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
