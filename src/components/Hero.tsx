"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Bus,
  CalendarCheck,
  CreditCard,
  GraduationCap,
  MessageSquare,
  ScanLine,
  Users,
} from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const systemNodes = [
  { label: "Admissions", x: "8%", y: "20%", icon: Users },
  { label: "Attendance", x: "64%", y: "12%", icon: CalendarCheck },
  { label: "Academics", x: "34%", y: "46%", icon: BookOpen },
  { label: "Finance", x: "78%", y: "47%", icon: CreditCard },
  { label: "Transport", x: "12%", y: "72%", icon: Bus },
  { label: "Exams", x: "50%", y: "78%", icon: GraduationCap },
  { label: "Comms", x: "80%", y: "78%", icon: MessageSquare },
];

const metrics = [
  { label: "students.sync", value: "4,280" },
  { label: "attendance.flow", value: "96.4%" },
  { label: "fee.settlement", value: "2.4Cr" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const { openDemo } = useDemoModal();
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[90vh] overflow-hidden pt-24 md:pt-32 lg:pt-40 pb-20">
      <motion.div
        className="absolute left-[7vw] top-40 hidden h-28 w-px bg-brand-600/30 lg:block"
        initial={reducedMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        aria-hidden
      />

      <div className="section-padding relative mx-auto grid max-w-7xl grid-cols-1 gap-16 pb-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 lg:-mt-12"
        >

          <motion.h1
            variants={itemVariants}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="mt-4 md:mt-8 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.05] text-[#1B203D] tracking-tight"
          >
            One Platform. Every Campus. One Login.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#1B203D]/80 mb-2"
          >
            Replace fragmented software with a unified, high-performance ERP designed for forward-thinking schools and colleges. Fast, reliable, and beautifully simple.
          </motion.p>

          <motion.div
            variants={itemVariants}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              type="button"
              onClick={openDemo}
              className="rounded-xl bg-brand-500 px-7 py-4 font-sans text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition-all hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/30"
            >
              Start Free Trial
            </button>
            <a
              href="#modules"
              className="rounded-xl border border-[#1B203D]/10 bg-white/50 px-7 py-4 font-sans text-sm font-semibold text-[#1B203D] backdrop-blur-xl transition-colors hover:border-brand-500 hover:text-brand-500"
            >
              Explore Modules
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.25, duration: 0.7 }}
          className="relative min-h-[580px]"
        >
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="os-panel relative h-auto min-h-[580px] overflow-hidden p-0 md:p-5"
          >
            <div className="flex items-start justify-between border-b border-brand-100 p-5 md:p-0 md:pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase text-brand-600">
                  command.center.live
                </p>
                <p className="mt-2 font-display text-2xl font-medium text-gray-950">
                  Institutional Mesh
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-gray-500">
                <span className="h-2 w-2 animate-pulse bg-brand-600" />
                Synced
              </div>
            </div>

            <div className="hidden md:block">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 640 580"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M100 142 C210 88 260 280 350 262 C445 242 440 95 535 86"
                  stroke="#2F80ED"
                  strokeOpacity="0.38"
                  strokeWidth="1.4"
                  strokeDasharray="8 10"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                />
                <motion.path
                  d="M112 420 C196 335 258 328 350 262 C434 202 490 282 535 295"
                  stroke="#2F80ED"
                  strokeOpacity="0.34"
                  strokeWidth="1.4"
                  strokeDasharray="8 10"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.18, duration: 1.4, ease: "easeInOut" }}
                />
                <motion.path
                  d="M350 262 C315 372 342 424 320 474 M350 262 C462 380 486 430 528 462"
                  stroke="#2F80ED"
                  strokeOpacity="0.34"
                  strokeWidth="1.4"
                  strokeDasharray="8 10"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.32, duration: 1.4, ease: "easeInOut" }}
                />
              </svg>

              {systemNodes.map((node, index) => (
                <motion.div
                  key={node.label}
                  className="absolute"
                  style={{ left: node.x, top: node.y }}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: reducedMotion ? 0 : 0.45 + index * 0.07 }}
                >
                  <div className="os-panel flex min-w-32 items-center gap-3 px-3 py-3">
                    <node.icon className="h-4 w-4 text-brand-600" />
                    <span className="font-mono text-[10px] uppercase text-gray-800">
                      {node.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Grid View */}
            <div className="mt-6 grid grid-cols-2 gap-3 px-5 md:hidden">
              {systemNodes.map((node, index) => (
                <motion.div
                  key={node.label}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reducedMotion ? 0 : 0.2 + index * 0.05 }}
                  className="flex items-center gap-2 rounded-xl border border-brand-100/50 bg-white/60 p-3 shadow-sm backdrop-blur-md"
                >
                  <node.icon className="h-4 w-4 text-brand-600" />
                  <span className="font-mono text-[9px] uppercase text-gray-800">
                    {node.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="relative mt-8 grid gap-3 px-5 pb-5 md:absolute md:bottom-5 md:left-5 md:right-5 md:mt-0 md:grid-cols-3 md:p-0">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/50 bg-white/70 p-4 shadow-sm backdrop-blur-xl transition-transform hover:-translate-y-1"
                >
                  <p className="font-mono text-[10px] text-[#1B203D]/60">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-mono text-xl font-medium text-[#1B203D]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <ScanLine className="absolute right-7 top-24 h-8 w-8 text-brand-600/50 hidden md:block" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
