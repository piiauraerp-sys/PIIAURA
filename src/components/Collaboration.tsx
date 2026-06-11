"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

export function Collaboration() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Logos merging horizontally
  const leftX = useTransform(smoothProgress, [0.1, 0.5], ["-32vw", "0vw"]);
  const rightX = useTransform(smoothProgress, [0.1, 0.5], ["32vw", "0vw"]);

  // Opacity of the initial two logos fades out at 0.5
  const initialLogosOpacity = useTransform(smoothProgress, [0.45, 0.52], [1, 0]);

  // The new merged logo scales up and fades in at 0.5
  const mixedLogoOpacity = useTransform(smoothProgress, [0.48, 0.55], [0, 1]);
  const mixedLogoScale = useTransform(smoothProgress, [0.48, 0.6], [0.8, 1]);

  // Burst effect
  const burstScale = useTransform(smoothProgress, [0.45, 0.55], [0, 2]);
  const burstOpacity = useTransform(smoothProgress, [0.45, 0.5, 0.6], [0, 0.8, 0]);

  // Text Reveal
  const textOpacity = useTransform(smoothProgress, [0.55, 0.65], [0, 1]);
  const textY = useTransform(smoothProgress, [0.55, 0.65], [20, 0]);

  // Connection Lines
  const linePathLength = useTransform(smoothProgress, [0.1, 0.45], [0, 1]);
  const lineOpacity = useTransform(smoothProgress, [0.1, 0.2, 0.45, 0.55], [0, 1, 1, 0]);

  // Quote while scrolling (appears between the logos before they merge)
  const quoteOpacity = useTransform(smoothProgress, [0.1, 0.2, 0.35, 0.45], [0, 1, 1, 0]);
  const quoteScale = useTransform(smoothProgress, [0.1, 0.2, 0.35, 0.45], [0.9, 1, 1, 1.1]);

  return (
    <section 
      ref={containerRef} 
      id="collaboration"
      className="relative min-h-[300vh] bg-sage-300"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        
        {/* Background ambient particles */}
        <div className="absolute inset-0 z-0 opacity-20" aria-hidden>
          <div className="absolute top-[20%] left-[10%] h-32 w-32 rounded-full bg-brand-500 blur-3xl opacity-30"></div>
          <div className="absolute bottom-[20%] right-[10%] h-40 w-40 rounded-full bg-brand-500 blur-3xl opacity-20"></div>
        </div>

        {/* Dynamic Quote While Scrolling */}
        <motion.div
          className="absolute top-24 md:top-40 w-full z-20 text-center px-6"
          style={{ opacity: quoteOpacity, scale: quoteScale }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-[#1B203D]">
            Collaborating Partners
          </h2>
        </motion.div>

        {/* The Connection Lines SVG */}
        <motion.svg 
          className="absolute inset-0 z-10 h-full w-full pointer-events-none"
          style={{ opacity: lineOpacity }}
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1B203D" strokeOpacity="0.05" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
          
          <motion.path
            d="M 200 300 L 800 300"
            fill="none"
            stroke="#1B203D"
            strokeWidth="2"
            strokeDasharray="8 8"
            style={{ pathLength: linePathLength }}
          />
        </motion.svg>

        {/* Central Glow Burst */}
        <motion.div
          className="absolute z-20 h-96 w-96 rounded-full bg-brand-400 blur-3xl mix-blend-multiply"
          style={{
            scale: burstScale,
            opacity: burstOpacity,
          }}
        />

        {/* Central Rings */}
        <motion.div
          className="absolute z-20 h-[500px] w-[500px] rounded-full border border-brand-500"
          style={{ scale: burstScale, opacity: burstOpacity }}
        />

        {/* Logos Container */}
        <div className="relative z-30 flex h-64 w-full items-center justify-center">
          
          {/* Left Logo - WebAura */}
          <motion.div
            style={{ x: leftX, opacity: initialLogosOpacity }}
            className="absolute z-30 flex items-center justify-center"
          >
            <div className="relative h-24 w-24 md:h-56 md:w-56 overflow-hidden rounded-2xl md:rounded-[2rem] bg-[#050505] shadow-2xl border border-white/10">
              <Image
                src="/logo-w-transparent.png"
                alt="WebAura Logo"
                fill
                className="object-contain p-4 md:p-8"
              />
            </div>
          </motion.div>

          {/* Right Logo - Pii Digital */}
          <motion.div
            style={{ x: rightX, opacity: initialLogosOpacity }}
            className="absolute z-30 flex items-center justify-center"
          >
            <div className="relative h-24 w-24 md:h-56 md:w-56 overflow-hidden rounded-2xl md:rounded-[2rem] bg-black shadow-2xl border border-white/10">
              <Image
                src="/partner-pii.png"
                alt="Pii Digital Technologies Logo"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Final Mixed Logo - Pii Aura ERP */}
          <motion.div
            style={{ scale: mixedLogoScale, opacity: mixedLogoOpacity }}
            className="absolute z-40 flex items-center justify-center"
          >
            <div className="relative h-32 w-32 md:h-72 md:w-72 overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-black shadow-2xl border border-white/10">
              <Image
                src="/logo-mixed.png"
                alt="Pii Aura ERP Solutions"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>

        {/* Text Reveal */}
        <motion.div
          className="absolute bottom-4 md:bottom-12 lg:bottom-16 w-full z-40 text-center px-4 md:px-6"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="font-display text-2xl md:text-5xl lg:text-6xl font-extrabold text-[#1B203D]">
            A unified operating layer.
          </h2>
          <p className="mt-2 md:mt-4 max-w-2xl mx-auto text-sm md:text-xl font-medium text-[#1B203D]/70 leading-relaxed">
            By fusing Pii Digital&apos;s enterprise cloud architecture with WebAura&apos;s intelligent design, we created Pii Aura—a singular, powerful operating system for education.
          </p>

          <div className="mt-4 md:mt-8 flex flex-row flex-wrap justify-center gap-2 md:gap-4">
            <a
              href="https://webauraindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1B203D]/10 bg-white/70 px-4 py-2 md:px-6 md:py-3 font-sans text-xs md:text-sm font-semibold text-[#1B203D] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 hover:shadow-lg"
            >
              Explore WebAura ↗
            </a>
            <a
              href="https://piidigitech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1B203D]/10 bg-white/70 px-4 py-2 md:px-6 md:py-3 font-sans text-xs md:text-sm font-semibold text-[#1B203D] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 hover:shadow-lg"
            >
              Explore Pii Digitech ↗
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
