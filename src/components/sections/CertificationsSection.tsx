"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const InteractiveTrophy = dynamic(() => import("@/components/3d/InteractiveTrophy"), {
  ssr: false,
});

interface CertProps {
  title: string;
  provider: string;
  id: string;
  description: string;
  link: string;
}

const CERTS_DATA: CertProps[] = [
  { 
    title: "Deep Dive In C++", 
    provider: "Udemy", 
    id: "01",
    description: "Mastery of Object-Oriented Programming (OOPs), pointers, templates, memory management, and Standard Template Library (STL).",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-237fe88c-42c7-46f1-8459-34e05bdf7e14.pdf"
  },
  { 
    title: "Mastering DSA (C/C++)", 
    provider: "Udemy", 
    id: "02",
    description: "Deep dive in data structures (trees, graphs, heap) and algorithms (dynamic programming, sorting, computational analysis).",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-e025012e-343e-4fce-a346-8f113b8b16d1.pdf"
  },
  { 
    title: "Full Stack Developer", 
    provider: "Oneroadmap", 
    id: "03",
    description: "Comprehensive instruction in modern frontend interfaces (React) and backend API pipelines (MERN framework).",
    link: "https://www.oneroadmap.io/skills/fs/certificate/CERT-4D6E5681"
  },
  { 
    title: "Java Hibernate", 
    provider: "Infosys", 
    id: "04",
    description: "Audited training in object-relational mappings, entity managers, query optimization, and transactions via Hibernate.",
    link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_01384323701413478433935_shared/1-a3b125cf-7b15-4f92-b714-a62fb4145511.pdf"
  },
  { 
    title: "Java Certification", 
    provider: "Oneroadmap", 
    id: "05",
    description: "Professional certification on core Java modules including multithreading, concurrency, streams, and collection structures.",
    link: "https://www.oneroadmap.io/skills/java/certificate/CERT-BDACD2BB"
  },
];


function CertFlipCard({ cert }: { cert: CertProps }) {
  const handleCardClick = () => {
    window.open(cert.link, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      className="w-full h-[220px] glass-card hover:border-brandRed/20 hover:shadow-glow-red p-6 flex flex-col justify-between border border-white/5 bg-black/40 backdrop-blur-md text-left transition-all duration-300 cursor-pointer group"
      onClick={handleCardClick}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-mono text-brandRed/75 uppercase tracking-widest">[ verified credential ]</span>
        <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider">{cert.provider}</span>
      </div>

      {/* Title & Description */}
      <div className="my-2">
        <h3 className="text-lg font-bold font-display text-white tracking-tight leading-tight mb-2 group-hover:text-brandRed/90 transition-colors">
          {cert.title}
        </h3>
        <p className="text-xs font-sans text-muted leading-relaxed font-light">
          {cert.description}
        </p>
      </div>

      {/* Action Link */}
      <div className="z-30 relative mt-2">
        <span className="text-[10px] font-mono text-white group-hover:text-brandRed tracking-widest uppercase hover:underline transition-colors flex items-center gap-1.5">
          VERIFY LICENSE &rarr;
        </span>
      </div>
    </motion.div>
  );
}

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const is3DInView = useInView(sectionRef, { margin: "200px" });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [burstTrigger, setBurstTrigger] = useState(false);

  const handleTrophyHover = () => {
    setBurstTrigger(true);
    // Reset trigger after 1s so it can fire again
    setTimeout(() => setBurstTrigger(false), 1000);
  };

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-black py-24 px-6 md:px-12 scroll-section overflow-hidden"
    >
      <div ref={ref} className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-12 z-10">
        
        {/* Left Columns (Span 2): Certifications Grid */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          <div className="flex flex-col gap-3 text-left">
            <span className="text-xs uppercase tracking-[0.4em] text-muted font-mono">
              {"// AUDITED CREDENTIALS"}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight">
              Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CERTS_DATA.map((cert) => (
              <CertFlipCard key={cert.id} cert={cert} />
            ))}
          </div>
        </div>

        {/* Right Column: Tata Award Trophy Card */}
        <div className="flex flex-col gap-10 justify-start">
          <div className="flex flex-col gap-3 text-left">
            <span className="text-xs uppercase tracking-[0.4em] text-muted font-mono">
              {"// RECOGNITION"}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight">
              Awards
            </h2>
          </div>

          {/* Trophy Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full h-full lg:h-[400px]"
          >
            <div
              onMouseEnter={handleTrophyHover}
              className="w-full h-full glass-card p-8 border border-white/5 bg-black/40 backdrop-blur-md text-left flex flex-col justify-between hover:border-brandRed/20 hover:shadow-glow-red select-none relative overflow-hidden group transition-all duration-300"
            >
              {/* Particle Burst Elements */}
              {burstTrigger &&
                Array.from({ length: 12 }).map((_, idx) => {
                  const angle = (idx * 2 * Math.PI) / 12;
                  const distance = 80 + Math.random() * 50;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * distance,
                        y: Math.sin(angle) * distance,
                        scale: [0, 1.5, 0],
                        opacity: [1, 1, 0],
                      }}
                      transition={{ duration: 1.0, ease: "easeOut" }}
                      className={`absolute w-2 h-2 rounded-full left-[50%] top-[45%] pointer-events-none z-20 shadow-glow ${
                        idx % 2 === 0 ? "bg-white" : "bg-brandRed"
                      }`}
                    />
                  );
                })}

              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase">[ honors & distinctions ]</span>
                <span className="text-xs font-mono text-white/50">SEPTEMBER 2024</span>
              </div>

              {/* Center Interactive 3D Trophy Model */}
              <div className="flex justify-center items-center py-2 relative">
                {is3DInView && <InteractiveTrophy />}
                {/* Background active glow */}
                <div className="absolute w-32 h-32 bg-white/5 blur-[50px] rounded-full group-hover:bg-brandRed/5 transition-colors pointer-events-none" />
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight leading-tight mb-2">
                  Tata Imagination Challenge
                </h3>
                <p className="text-xs font-sans text-muted leading-relaxed font-light">
                  National Semi-Finalist in India&apos;s largest ideas competition. Recognized among thousands of participants across the nation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
