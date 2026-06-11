"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const TOTAL_DURATION_MS = 3500;
const easePrecision = [0.85, 0, 0.15, 1] as const;

export const IntroAnimation = () => {
  const reducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    let timer: number | undefined;
    const frame = window.requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const hasPlayed = sessionStorage.getItem("introPlayed");
      const forceReplay = window.location.search.includes("replay=1");

      if (hasPlayed && !forceReplay) return;

      sessionStorage.setItem("introPlayed", "true");
      setShowIntro(true);

      timer = window.setTimeout(
        () => setShowIntro(false),
        prefersReducedMotion ? 900 : TOTAL_DURATION_MS,
      );
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (timer) window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white overflow-hidden"
          initial={{ y: 0 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.8, ease: easePrecision }}
          aria-label="Pii Aura intro animation"
        >
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

          {/* Logo container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 1.5, ease: easePrecision }}
            className="relative w-40 h-40 sm:w-48 sm:h-48 z-10 drop-shadow-2xl flex items-center justify-center bg-[#050505] rounded-[2rem] overflow-hidden border border-gray-800/20"
          >
            <Image
              src="/logo-w-transparent.png"
              alt="Pii Aura Logo"
              fill
              className="object-contain p-6"
              priority
            />
          </motion.div>

          {/* Annotations overlay */}
          <motion.div
            className="absolute left-6 top-6 font-mono text-xs font-bold uppercase leading-5 text-gray-800 sm:left-10 sm:top-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 1, delay: 0.5, ease: easePrecision }}
          >
            SYSTEM.INIT / 01
            <br />
            LOADING.MODULES: READY
          </motion.div>

          <motion.div
            className="absolute bottom-6 right-6 text-right font-mono text-xs font-bold uppercase leading-5 text-gray-800 sm:bottom-10 sm:right-10"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 1, delay: 0.7, ease: easePrecision }}
          >
            AURA.ERP / {new Date().getFullYear()}
            <br />
            STATUS: ONLINE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
