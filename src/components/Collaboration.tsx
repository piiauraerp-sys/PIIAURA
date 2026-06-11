"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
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
    restDelta: 0.001,
  });

  const leftX = useTransform(smoothProgress, [0.1, 0.5], ["-28vw", "0vw"]);
  const rightX = useTransform(smoothProgress, [0.1, 0.5], ["28vw", "0vw"]);
  const initialLogosOpacity = useTransform(smoothProgress, [0.45, 0.52], [1, 0]);
  const mixedLogoOpacity = useTransform(smoothProgress, [0.48, 0.55], [0, 1]);
  const mixedLogoScale = useTransform(smoothProgress, [0.48, 0.6], [0.85, 1]);
  const burstScale = useTransform(smoothProgress, [0.45, 0.55], [0, 2]);
  const burstOpacity = useTransform(smoothProgress, [0.45, 0.5, 0.6], [0, 0.8, 0]);
  const textOpacity = useTransform(smoothProgress, [0.55, 0.65], [0, 1]);
  const textY = useTransform(smoothProgress, [0.55, 0.65], [20, 0]);
  const linePathLength = useTransform(smoothProgress, [0.1, 0.45], [0, 1]);
  const lineOpacity = useTransform(smoothProgress, [0.1, 0.2, 0.45, 0.55], [0, 1, 1, 0]);
  const quoteOpacity = useTransform(smoothProgress, [0.1, 0.2, 0.35, 0.45], [0, 1, 1, 0]);
  const quoteScale = useTransform(smoothProgress, [0.1, 0.2, 0.35, 0.45], [0.9, 1, 1, 1.1]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.12, 0.22], [1, 1, 0]);

  return (
    <section
      ref={containerRef}
      id="collaboration"
      className="relative min-h-[250vh] bg-sage-300"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-6 md:py-24">
        <div className="absolute inset-0 z-0 opacity-20" aria-hidden>
          <div className="absolute left-[10%] top-[20%] h-32 w-32 rounded-full bg-brand-500 opacity-30 blur-3xl" />
          <div className="absolute bottom-[20%] right-[10%] h-40 w-40 rounded-full bg-brand-500 opacity-20 blur-3xl" />
        </div>

        <motion.svg
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          style={{ opacity: lineOpacity }}
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#1B203D"
              strokeOpacity="0.05"
              strokeWidth="1"
            />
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

        <motion.div
          className="absolute z-20 h-72 w-72 rounded-full bg-brand-400 mix-blend-multiply blur-3xl md:h-96 md:w-96"
          style={{ scale: burstScale, opacity: burstOpacity }}
        />
        <motion.div
          className="absolute z-20 h-[360px] w-[360px] rounded-full border border-brand-500 md:h-[500px] md:w-[500px]"
          style={{ scale: burstScale, opacity: burstOpacity }}
        />

        <motion.div
          className="absolute left-0 right-0 top-[5.5rem] z-30 flex flex-col items-center gap-1.5 md:hidden"
          style={{ opacity: scrollHintOpacity }}
          aria-hidden
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#1B203D]/55">
            Continue scrolling
          </p>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4 text-[#1B203D]/45" strokeWidth={2} />
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-20 mb-4 w-full text-center md:mb-6"
          style={{ opacity: quoteOpacity, scale: quoteScale }}
        >
          <h2 className="font-display text-3xl font-extrabold text-[#1B203D] md:text-5xl">
            Collaborating Partners
          </h2>
        </motion.div>

        <div className="relative z-30 flex min-h-[180px] w-full max-w-4xl flex-1 items-center justify-center md:min-h-[240px]">
          <motion.div
            style={{ x: leftX, opacity: initialLogosOpacity }}
            className="absolute z-30 flex items-center justify-center"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-white/10 bg-[#050505] shadow-2xl md:h-36 md:w-36 md:rounded-[2rem]">
              <Image
                src="/logo-w-transparent.png"
                alt="WebAura Logo"
                fill
                className="object-contain p-3 md:p-6"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ x: rightX, opacity: initialLogosOpacity }}
            className="absolute z-30 flex items-center justify-center"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl md:h-36 md:w-36 md:rounded-[2rem]">
              <Image
                src="/partner-pii.png"
                alt="Pii Digital Technologies Logo"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ scale: mixedLogoScale, opacity: mixedLogoOpacity }}
            className="absolute z-40 flex items-center justify-center"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-[1.25rem] border border-white/10 bg-black shadow-2xl md:h-44 md:w-44 md:rounded-[2rem]">
              <Image
                src="/logo-mixed.png"
                alt="Pii Aura ERP Solutions"
                fill
                className="object-contain p-2 md:p-4"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative z-40 mt-6 w-full max-w-2xl text-center md:mt-8"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="font-display text-2xl font-extrabold text-[#1B203D] md:text-4xl lg:text-5xl">
            A unified operating layer.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#1B203D]/70 md:mt-4 md:text-lg">
            By fusing Pii Digital&apos;s enterprise cloud architecture with WebAura&apos;s
            intelligent design, we created Pii Aura—a singular, powerful operating system
            for education.
          </p>

          <div className="mt-5 flex flex-row flex-wrap justify-center gap-2 md:mt-8 md:gap-4">
            <a
              href="https://webauraindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1B203D]/10 bg-white/70 px-4 py-2 font-sans text-xs font-semibold text-[#1B203D] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 hover:shadow-lg md:px-6 md:py-3 md:text-sm"
            >
              Explore WebAura ↗
            </a>
            <a
              href="https://piidigitech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1B203D]/10 bg-white/70 px-4 py-2 font-sans text-xs font-semibold text-[#1B203D] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 hover:shadow-lg md:px-6 md:py-3 md:text-sm"
            >
              Explore Pii Digitech ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
