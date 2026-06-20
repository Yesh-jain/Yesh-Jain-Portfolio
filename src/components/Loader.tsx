"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 2.6s total animation time, then transition out
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          className="fixed inset-0 bg-black z-[99999] flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-100vh",
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
          }}
        >
          {/* Subtle background glow */}
          <div className="absolute w-[400px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="flex flex-col items-center gap-6 z-10">
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-4xl md:text-6xl font-bold font-display uppercase text-white tracking-[1.5em] pl-[1.5em] select-none text-center"
                initial={{ letterSpacing: "2em", opacity: 0, paddingLeft: "2em" }}
                animate={{
                  letterSpacing: "0.25em",
                  opacity: 1,
                  paddingLeft: "0.25em"
                }}
                transition={{
                  duration: 1.8,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                YESH JAIN
              </motion.h1>
            </motion.div>

            <motion.div
              className="h-[1px] bg-white/20"
              initial={{ width: 0 }}
              animate={{ width: 140 }}
              transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.p
              className="text-[10px] tracking-[0.5em] uppercase text-muted font-sans font-medium"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 0.5, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" }}
            >
              FULL STACK DEVELOPER
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
