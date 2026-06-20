"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar only after scrolling past 80% of the viewport height (past the Hero section)
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Track active section for indicator highlighting
      const sections = ["about", "skills", "projects", "experience", "certifications", "contact"];
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // Lenis smooth scrolls when scrollIntoView is called
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 border-b border-white/[0.04] bg-black/40 backdrop-blur-md px-6 py-4 md:px-12 flex items-center justify-between pointer-events-auto"
      initial={{ y: -80, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Brand Monogram */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="text-xl font-bold font-display tracking-widest text-white hover:opacity-80 transition-opacity select-none cursor-pointer"
      >
        YJ
      </button>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest text-muted">
        {["about", "skills", "projects", "experience", "certifications", "contact"].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item)}
            className={`hover:text-white capitalize transition-all relative py-1 ${
              activeSection === item ? "text-white" : ""
            }`}
          >
            {item}
            {activeSection === item && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                layoutId="activeNavLine"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* CTA Button */}
      <div>
        <button
          onClick={() => scrollToSection("contact")}
          className="border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 px-5 py-2 rounded-full text-[10px] font-bold tracking-widest text-white transition-all hover:shadow-glow interactive-element uppercase"
        >
          Let&apos;s Talk
        </button>
      </div>
    </motion.nav>
  );
}
