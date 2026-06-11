"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function InstitutionTypes() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="for-schools" className="section-padding relative overflow-hidden bg-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p className="font-mono text-[10px] uppercase text-brand-500">
              segment / k12
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold text-[#1B203D] lg:text-5xl">
              Engineered for K-12 Schools.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#1B203D]/70">
              From kindergarten to high school, manage the complete student
              journey. Handle complex timetables, parent communication, and
              curriculum tracking with zero friction.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Parent-Teacher Communication App",
                "Automated Fee Collection",
                "Live Transport Tracking",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" />
                  <span className="text-[#1B203D]/80 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-brand-500/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#1B203D]/10 pb-6">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#1B203D]">
                    Morning Assembly
                  </h3>
                  <p className="mt-1 font-mono text-[10px] text-brand-500">
                    Live Attendance Feed
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">
                  <span className="font-mono text-sm font-bold text-brand-500">
                    94%
                  </span>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  { grade: "Grade 10-A", status: "Marked", time: "08:14 AM" },
                  { grade: "Grade 10-B", status: "Pending", time: "--:--" },
                  { grade: "Grade 11-Sci", status: "Marked", time: "08:11 AM" },
                ].map((row, i) => (
                  <div
                    key={row.grade}
                    className="flex items-center justify-between rounded-xl border border-[#1B203D]/5 bg-white px-4 py-3 shadow-sm"
                  >
                    <span className="font-sans font-medium text-[#1B203D]">
                      {row.grade}
                    </span>
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          row.status === "Marked"
                            ? "text-brand-500"
                            : "text-[#1B203D]/40",
                        )}
                      >
                        {row.status}
                      </span>
                      <span className="font-mono text-[10px] text-[#1B203D]/50">
                        {row.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-brand-500/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#1B203D]/10 pb-6">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#1B203D]">
                    Course Registration
                  </h3>
                  <p className="mt-1 font-mono text-[10px] text-brand-500">
                    Fall Semester Peak Load
                  </p>
                </div>
                <div className="flex h-3 w-3 rounded-full bg-brand-500 shadow-[0_0_12px_rgba(47,128,237,0.6)]" />
              </div>
              <div className="mt-6 flex h-40 items-end gap-2 border-b border-[#1B203D]/10 pb-4 sm:gap-4">
                {[40, 70, 45, 90, 65, 85, 100].map((height, i) => (
                  <motion.div
                    // eslint-disable-next-line react/no-array-index-key
                    key={i}
                    className="w-full rounded-t-md bg-brand-500/20"
                    initial={reducedMotion ? false : { height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.8 }}
                  >
                    <div className="h-1 w-full rounded-t-md bg-brand-500" />
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 flex justify-between font-mono text-[9px] text-[#1B203D]/50">
                <span>08:00 AM</span>
                <span>12:00 PM</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="order-1 flex flex-col justify-center lg:order-2"
          >
            <p className="font-mono text-[10px] uppercase text-brand-500">
              segment / higher_ed
            </p>
            <h2 id="for-colleges" className="mt-4 font-display text-4xl font-extrabold text-[#1B203D] lg:text-5xl">
              Architected for Colleges.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#1B203D]/70">
              Built to handle the scale and complexity of higher education. Manage
              credit systems, choice-based electives, alumni networks, and campus
              placements effortlessly.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Choice-Based Credit System (CBCS)",
                "Alumni & Placement Portal",
                "High-Volume Online Exams",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" />
                  <span className="text-[#1B203D]/80 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
