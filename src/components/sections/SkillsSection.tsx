"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const InteractiveSkillOrbs = dynamic(() => import("../3d/InteractiveSkillOrbs"), {
  ssr: false,
});

const SKILLS_DATA = [
  {
    category: "Languages",
    skills: ["Java", "C++", "JavaScript"],
  },
  {
    category: "Backend",
    skills: ["Spring Boot", "Spring MVC", "REST APIs", "Express.js", "Apache Kafka"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Axios"],
  },
  {
    category: "Database",
    skills: ["MySQL", "MongoDB Atlas", "Mongoose", "JDBC", "Hibernate"],
  },
  {
    category: "DevOps",
    skills: ["Git", "Docker", "Maven", "Apache Tomcat", "ServiceNow"],
  },
  {
    category: "Tools",
    skills: ["IntelliJ IDEA", "VS Code", "Notion"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 20,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 180,
      damping: 15,
    },
  },
};

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const is3DInView = useInView(sectionRef, { margin: "200px" });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-black py-20 px-6 md:px-12 scroll-section overflow-hidden"
    >
      {/* 3D Floating Skill Orbs in background */}
      {is3DInView && <InteractiveSkillOrbs />}

      <div ref={ref} className="max-w-6xl w-full flex flex-col gap-12 z-10">
        <div className="flex flex-col gap-3 text-left">
          <span className="text-xs uppercase tracking-[0.4em] text-muted font-mono">
            {"// EXPERTISE & TOOLKITS"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight">
            Core Competencies
          </h2>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILLS_DATA.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className="glass-card p-6 border border-white/5 bg-black/40 backdrop-blur-md flex flex-col gap-4 text-left hover:border-white/15"
            >
              <h3 className="text-sm font-semibold font-mono tracking-widest text-white/80 uppercase">
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={tagVariants}
                    whileHover={{ scale: 1.08, borderColor: "rgba(255, 255, 255, 0.4)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="px-3.5 py-1.5 text-xs font-sans tracking-wide text-white/70 bg-white/5 border border-white/10 rounded-full select-none cursor-default interactive-element transition-all shadow-sm hover:shadow-glow hover:text-white"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
