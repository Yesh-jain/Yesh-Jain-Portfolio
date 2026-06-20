"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";

// Dynamically load the particle background with SSR disabled to prevent hydration mismatch on Canvas APIs
const ParticleBackground = dynamic(() => import("@/components/3d/ParticleBackground"), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Lock scroll during loader phase
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isLoading]);

  const handleExplore = () => {
    const el = document.getElementById("about");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Loader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <main className="relative min-h-screen w-full bg-black select-none overflow-hidden">
          {/* Floating background particle field covering the whole site */}
          <ParticleBackground />

          {/* Sections */}
          <HeroSection onExplore={handleExplore} />
          
          <AboutSection />
          
          <SkillsSection />
          
          <ProjectsSection />
          
          <ExperienceSection />
          
          <CertificationsSection />
          
          <ContactSection />
        </main>
      )}
    </>
  );
}
