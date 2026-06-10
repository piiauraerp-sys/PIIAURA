"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BarChart2, Building2, Unplug } from "lucide-react";

const problems = [
  {
    icon: Unplug,
    title: "Disconnected Tools",
    description:
      "Admissions in spreadsheets, fees in another app, attendance on paper — nothing talks to each other.",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    icon: Building2,
    title: "Multi-Branch Chaos",
    description:
      "Managing multiple campuses with separate systems creates data silos and reporting nightmares.",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    icon: BarChart2,
    title: "Zero Real-Time Analytics",
    description:
      "Leadership makes decisions on week-old reports while opportunities slip through the cracks.",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
];

export function Problem() {
  const reducedMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="features" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 lg:text-4xl">
            The Problem With How Institutions Run Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Most schools and colleges operate on 5 to 15 disconnected tools. The
            hidden cost is chaos, errors, and lost revenue.
          </p>
        </div>

        <motion.div
          ref={ref}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reducedMotion ? 0 : 0.15 },
            },
          }}
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: reducedMotion ? 0 : 0.5 }}
              className="cursor-default rounded-2xl border border-gray-100 bg-white p-7 shadow-card transition-all duration-300 hover:border-brand-100 hover:shadow-card-hover"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${problem.iconBg}`}
              >
                <problem.icon className={`h-6 w-6 ${problem.iconColor}`} />
              </div>
              <h3 className="mt-5 font-semibold text-gray-900">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 rounded-2xl bg-brand-600 p-8 text-center">
          <p className="font-display text-xl font-semibold text-white">
            Pii Aura fixes all of this. One login. One unified educational
            infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
