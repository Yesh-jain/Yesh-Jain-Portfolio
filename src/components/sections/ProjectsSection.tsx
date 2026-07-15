"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

interface ProjectProps {
  title: string;
  period: string;
  stack: string[];
  role: string;
  highlights: string[];
  metrics: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const PROJECTS_DATA: ProjectProps[] = [
  {
    title: "CitySync",
    period: "Sept 2023 – Oct 2024",
    stack: ["Java", "MySQL", "Spring Boot", "Spring Security", "Spring JPA"],
    role: "Full Stack Developer",
    highlights: [
      "Role-based discussion forum leading to better departmental alignment",
      "Intelligent project overlap detection modules to optimize scheduling",
      "Spring Security multi-tier authentication for 100+ active administrative users",
      "Built 5 core functional modules: authorization, scheduling, task & resource management",
      "Deployed on Linux with 15+ comprehensive real-world load testing scenarios",
    ],
    metrics: ["+30% Communication", "-45% Resource Conflicts", "60% Faster Onboarding"],
    liveUrl: "https://citysync-fh2m.onrender.com",
    githubUrl: "https://github.com/Yesh-jain/CitySync",
  },
  {
    title: "User Management Dashboard",
    period: "Jun 2025 – Present",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js (MERN)", "REST APIs", "Git"],
    role: "Lead Full Stack Developer Intern",
    highlights: [
      "Dynamic CRUD dashboard integrating secure role-based administrative authentication",
      "RESTful API configured with MongoDB Atlas supporting high concurrent traffic loads",
      "Responsive React UI achieving cross-browser compatibility benchmarks",
      "Utilized Agile and Git version control for continuous integration pipelines",
      "Automated testing suites to lower backend query response latency",
    ],
    metrics: ["+35% Admin Efficiency", "95% Cross-Browser Fit", "-40% Query Latency"],
    githubUrl: "https://github.com/Yesh-jain",
  },
];

interface ColorTheme {
  accent: string;
  glow: string;
  gradient: string;
  textGlow: string;
  tagBg: string;
  tagBorder: string;
  borderHover: string;
  blobColor: string;
}

const COLOR_THEMES: ColorTheme[] = [
  {
    accent: "text-cyan-400",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.06)] hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]",
    gradient: "from-cyan-500/10 via-blue-600/5 to-transparent",
    textGlow: "drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]",
    tagBg: "bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-300/80",
    tagBorder: "border-cyan-500/15 hover:border-cyan-500/40 hover:text-cyan-300",
    borderHover: "hover:border-cyan-500/30",
    blobColor: "bg-cyan-500/10",
  },
  {
    accent: "text-purple-400",
    glow: "shadow-[0_0_40px_rgba(168,85,247,0.06)] hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]",
    gradient: "from-purple-500/10 via-pink-600/5 to-transparent",
    textGlow: "drop-shadow-[0_0_8px_rgba(168,85,247,0.3)]",
    tagBg: "bg-purple-500/5 hover:bg-purple-500/10 text-purple-300/80",
    tagBorder: "border-purple-500/15 hover:border-purple-500/40 hover:text-purple-300",
    borderHover: "hover:border-purple-500/30",
    blobColor: "bg-purple-500/10",
  },
  {
    accent: "text-rose-400",
    glow: "shadow-[0_0_40px_rgba(244,63,94,0.06)] hover:shadow-[0_0_40px_rgba(244,63,94,0.18)]",
    gradient: "from-rose-500/10 via-orange-600/5 to-transparent",
    textGlow: "drop-shadow-[0_0_8px_rgba(244,63,94,0.3)]",
    tagBg: "bg-rose-500/5 hover:bg-rose-500/10 text-rose-300/80",
    tagBorder: "border-rose-500/15 hover:border-rose-500/40 hover:text-rose-300",
    borderHover: "hover:border-rose-500/30",
    blobColor: "bg-rose-500/10",
  }
];

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function ProjectVisual({ idx }: { idx: number }) {
  if (idx === 0) {
    return (
      <div className="relative w-full h-[280px] md:h-[320px] rounded-2xl border border-white/5 bg-neutral-950/80 overflow-hidden flex flex-col font-mono text-[10px] text-gray-400 p-4 shadow-2xl backdrop-blur-md">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-2.5">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[8px] text-white/30 uppercase tracking-wider">citysync-backend-service</span>
          <span className="w-10" />
        </div>
        
        {/* Terminal Body */}
        <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
          <div className="flex gap-2">
            <span className="text-cyan-400 font-bold">~</span>
            <span>mvn spring-boot:run</span>
          </div>
          <div className="text-white/40 leading-relaxed">
            [INFO] Scanning for projects... <br/>
            [INFO] Building CitySync API 1.0.0-RELEASE <br/>
            [INFO] Bootstrapping JPA repositories...
          </div>
          <div className="flex gap-2 text-emerald-400 font-medium">
            <span>[OK]</span>
            <span>HikariPool-1 - Connection established</span>
          </div>
          
          <div className="text-white/80 border border-cyan-500/10 bg-cyan-950/10 p-2.5 rounded-lg flex flex-col gap-1 my-1">
            <div className="flex justify-between items-center text-[8px] text-cyan-300 font-bold uppercase tracking-wider">
              <span>Overlap Detection Engine</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "88%" }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="bg-cyan-400 h-full" 
              />
            </div>
            <div className="flex justify-between text-[8px] text-white/40 mt-1">
              <span>Processing conflict patterns...</span>
              <span>88% Efficiency Match</span>
            </div>
          </div>
          
          <div className="text-white/30 text-[9px] leading-snug">
            2026-06-20 22:45:10.423 INFO - REST endpoints active on port 8080 <br/>
            2026-06-20 22:45:11.119 INFO - Database migration completed
          </div>
        </div>
        
        {/* Floating background blur */}
        <div className="absolute -right-16 -bottom-16 w-32 h-32 rounded-full blur-[50px] opacity-20 bg-cyan-400 pointer-events-none" />
      </div>
    );
  } else {
    return (
      <div className="relative w-full h-[280px] md:h-[320px] rounded-2xl border border-white/5 bg-neutral-950/80 overflow-hidden flex flex-col p-4 shadow-2xl backdrop-blur-md">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-3.5">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[8px] font-mono text-white/30 uppercase tracking-wider">MERN-DASHBOARD</span>
          <span className="w-10" />
        </div>

        {/* Mock UI Grid */}
        <div className="flex-1 flex flex-col gap-3 font-mono">
          {/* Header Row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: "1,249", label: "Total Users", col: "text-purple-400" },
              { val: "99.9%", label: "API Uptime", col: "text-pink-400" },
              { val: "12ms", label: "Query Latency", col: "text-purple-300" }
            ].map((stat, sIdx) => (
              <div key={sIdx} className="bg-white/[0.01] border border-white/5 p-2 rounded-lg flex flex-col justify-center">
                <span className={`text-xs font-bold ${stat.col}`}>{stat.val}</span>
                <span className="text-[7px] text-gray-500 uppercase tracking-wider mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* User Row (Animated CRUD List) */}
          <div className="flex-1 bg-white/[0.01] border border-white/5 rounded-lg p-2 flex flex-col gap-1.5 overflow-hidden">
            <span className="text-[8px] text-gray-500 uppercase tracking-wider mb-0.5 block">Active Users (Database Live)</span>
            {[
              { name: "Yesh Jain", role: "Admin", status: "Active", mail: "yesh@jain.com" },
              { name: "John Doe", role: "User", status: "Active", mail: "john@doe.com" },
              { name: "Sarah Smith", role: "Editor", status: "Offline", mail: "sarah@smith.com" }
            ].map((user, uIdx) => (
              <motion.div 
                key={uIdx} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: uIdx * 0.08 }}
                className="flex items-center justify-between border-b border-white/[0.02] pb-1 last:border-b-0 text-[8px]"
              >
                <div className="flex flex-col">
                  <span className="text-white/80 font-medium">{user.name}</span>
                  <span className="text-gray-600 text-[7px]">{user.mail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">{user.role}</span>
                  <span className={`px-1 rounded-full text-[6px] ${user.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-white/5 text-gray-500"}`}>
                    {user.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating background blur */}
        <div className="absolute -right-16 -bottom-16 w-32 h-32 rounded-full blur-[50px] opacity-20 bg-purple-400 pointer-events-none" />
      </div>
    );
  }
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectProps[]>(PROJECTS_DATA);

  // Fetch dynamic projects from Spring Boot backend on mount
  useEffect(() => {
    fetch("http://localhost:8080/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("CORS or Server Error");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch((err) => {
        console.warn("Spring Boot backend offline or unreachable. Falling back to static project data.", err);
      });
  }, []);

  return (
    <section id="projects" className="relative py-24 md:py-36 bg-black border-t border-white/5 overflow-hidden">
      {/* Decorative Blur Ambient Blobs */}
      <div className="absolute top-1/4 left-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none pulse-glow-red" />
      <div className="absolute bottom-1/4 right-[-10%] w-[350px] h-[350px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none pulse-glow-red" style={{ animationDelay: "-3s" }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24 text-center md:text-left"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-cyan-400 font-mono mb-3 block">
            {"// PORTFOLIO SHOWCASE"}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white tracking-tight leading-none">
            Featured Projects
          </h2>
          <p className="text-sm font-sans text-muted leading-relaxed font-light mt-4 max-w-xl">
            A curated selection of software engineering work across Spring Boot frameworks and full-stack MERN architectures.
          </p>
        </motion.div>

        {/* Vertically Stacked Projects */}
        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, idx) => {
            const theme = COLOR_THEMES[idx % COLOR_THEMES.length];
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                className={`w-full flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-10 md:gap-16 items-center`}
              >
                
                {/* Left/Right Interactive Mockup (TiltCard) */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <TiltCard className="w-full max-w-[450px]">
                    <div className={`p-1.5 rounded-2xl bg-gradient-to-br ${theme.gradient} border border-white/5`}>
                      <ProjectVisual idx={idx} />
                    </div>
                  </TiltCard>
                </div>

                {/* Left/Right Text Details */}
                <div className="w-full md:w-1/2 flex flex-col text-left justify-center">
                  
                  {/* Period Badge & Accent Pill */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-[9px] font-mono tracking-widest uppercase border border-white/10 px-3 py-1 rounded-full bg-white/[0.01] text-gray-400`}>
                      {project.period}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isEven ? "bg-cyan-400" : "bg-purple-400"} animate-pulse`} />
                  </div>

                  {/* Title & Role */}
                  <h3 className={`text-3xl md:text-4xl font-bold font-display text-white tracking-tight ${theme.textGlow}`}>
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono tracking-wider text-white/50 uppercase mt-1 mb-6 block">
                    {project.role}
                  </span>

                  {/* Highlights (bullets with transition) */}
                  <div className="flex flex-col gap-3.5 mb-8">
                    {project.highlights.slice(0, 5).map((highlight, hIdx) => (
                      <motion.div 
                        key={hIdx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + hIdx * 0.05 }}
                        className="flex gap-3 text-xs md:text-sm text-muted font-sans font-light leading-relaxed"
                      >
                        <span className={`${theme.accent} font-mono mt-0.5`}>&#8212;</span>
                        <p className="text-gray-400">{highlight}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {project.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className={`px-3 py-1 bg-white/[0.02] border border-white/5 rounded text-[10px] font-mono font-semibold text-white/90 tracking-wider uppercase transition-all shadow-glow ${theme.tagBorder}`}
                      >
                        {metric}
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Row */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 text-[9px] font-mono rounded font-semibold uppercase bg-neutral-950 border border-white/5 text-gray-500`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex gap-3 mt-6">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono font-semibold uppercase tracking-wider border transition-all duration-300 ${
                            idx === 0
                              ? "border-cyan-500/30 text-cyan-400 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-500/60 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                              : "border-purple-500/30 text-purple-400 bg-purple-500/5 hover:bg-purple-500/15 hover:border-purple-500/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                          }`}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                          </svg>
                          Live Demo
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                          </svg>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-mono font-semibold uppercase tracking-wider border border-white/10 text-gray-400 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 hover:text-white transition-all duration-300"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                          </svg>
                          GitHub
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  )}

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
