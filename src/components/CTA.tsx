"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function CTA() {
  const { openDemo } = useDemoModal();
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-padding relative overflow-hidden bg-white">
      <div className="section-marker absolute right-0 top-8">GO</div>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="relative overflow-hidden border-y border-brand-200 py-16"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>

              <h2 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.9] text-gray-950 lg:text-8xl">
                Put the campus control plane in motion.
              </h2>
            </div>
            <div>
              <p className="text-xl leading-8 text-gray-600">
                See the operating system across real admissions, fee,
                attendance, exam, HR, transport, and parent communication
                workflows.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openDemo}
                  className="bg-brand-600 px-6 py-4 font-mono text-xs uppercase text-white transition-colors hover:bg-brand-700"
                >
                  Schedule Guided Tour
                </button>
                <a
                  href="tel:+917989995014"
                  className="border border-brand-200 bg-white/70 px-6 py-4 font-mono text-xs uppercase text-gray-950 backdrop-blur-xl transition-colors hover:border-brand-600 hover:text-brand-600"
                >
                  Call +91 79899 95014
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
