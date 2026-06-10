"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const barHeights = [40, 65, 45, 80, 55, 70, 50];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const { openDemo } = useDemoModal();
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle, #e0e7ff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />
      <div className="section-padding relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-600"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              TRUSTED BY SCHOOLS & COLLEGES ACROSS INDIA
            </motion.div>

            <motion.h1
              variants={itemVariants}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="mt-6 font-display text-5xl font-bold leading-tight text-gray-900 lg:text-6xl"
            >
              One Platform for{" "}
              <span className="gradient-text">
                Every School & College Operation
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-gray-500"
            >
              Pii Aura unifies admissions, academics, attendance, exams, fees,
              HR, and parent communication — for institutions of any scale.
              Explore the system live instantly.
            </motion.p>

            <motion.div
              variants={itemVariants}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={openDemo}
                className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white shadow-glow transition-colors hover:bg-brand-700"
              >
                Book Free Demo →
              </button>
              <a
                href="#modules"
                className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-brand-300 hover:text-brand-600"
              >
                Explore Live Sandbox
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reducedMotion ? 0 : 0.4, duration: 0.6 }}
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-semibold text-gray-800">
                  Institutional Overview
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  LIVE
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Students", value: "4,280", trend: "+12%" },
                  { label: "Attendance", value: "96.4%", trend: "+2.1%" },
                  { label: "Fee Collected", value: "₹2.4Cr", trend: "+18%" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-gray-50 p-3"
                  >
                    <p className="text-[10px] text-gray-400">{metric.label}</p>
                    <p className="mt-1 text-sm font-bold text-gray-900">
                      {metric.value}
                    </p>
                    <span className="mt-1 inline-block rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-medium text-green-600">
                      {metric.trend}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex h-32 items-end justify-between gap-2 px-2">
                {barHeights.map((height, i) => (
                  <motion.div
                    key={i}
                    className="w-full rounded-t-md bg-brand-600"
                    style={{ height, transformOrigin: "bottom" }}
                    initial={reducedMotion ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.6 + i * 0.08,
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
