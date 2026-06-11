"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const problems = [
  {
    code: "01",
    title: "Fragmented inputs",
    description:
      "Admissions, fees, attendance, and academic records are captured in different places, so every report starts with reconciliation.",
  },
  {
    code: "02",
    title: "Slow institutional visibility",
    description:
      "Leadership sees branch health after the moment has passed, with decisions depending on exports, calls, and manual escalation.",
  },
  {
    code: "03",
    title: "Operational drag at scale",
    description:
      "Every new campus multiplies permission models, reporting formats, fee logic, and parent communication complexity.",
  },
];

export function Problem() {
  const reducedMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18 });

  return (
    <section id="features" className="section-padding relative overflow-hidden bg-transparent">
      <div className="section-marker absolute right-0 top-10">01</div>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="lg:sticky lg:top-28 z-10 pb-4 lg:pb-0">
            <h2 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] text-[#1B203D] lg:text-7xl">
              Institutions do not need another tool. They need an operating layer.
            </h2>
          </div>

          <motion.div
            ref={ref}
            className="relative pt-8 flex flex-col gap-6"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: reducedMotion ? 0 : 0.16 },
              },
            }}
          >
            {problems.map((problem, index) => (
              <motion.div
                key={problem.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: reducedMotion ? 0 : 0.5 }}
                className="relative grid gap-6 rounded-3xl border border-white/80 bg-white p-8 shadow-md md:grid-cols-[auto_1fr]"
              >
                <p className="font-mono text-5xl font-light text-brand-500">
                  {problem.code}
                </p>
                <div className="pt-2">
                  <h3 className="font-display text-3xl font-extrabold text-[#1B203D]">
                    {problem.title}
                  </h3>
                  <p className="mt-3 max-w-xl font-bold text-lg leading-relaxed text-[#1B203D]/80">
                    {problem.description}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="mt-6 rounded-3xl bg-brand-500 p-8 shadow-lg shadow-brand-500/20">
              <p className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-white lg:text-4xl">
                Pii Aura turns those disconnected processes into one programmable education infrastructure.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
