"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Bus,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  FileText,
  MessageSquare,
  UserPlus,
} from "lucide-react";

const modules = [
  {
    icon: UserPlus,
    title: "Admissions",
    description: "Applications, merit lists, interviews, enrollment workflow.",
    x: "10%",
    y: "22%",
    metric: "842 leads",
    rows: ["New inquiry", "Document check", "Seat reserved"],
  },
  {
    icon: ClipboardCheck,
    title: "Attendance",
    description: "Biometric, RFID, mobile marking, late alerts.",
    x: "32%",
    y: "12%",
    metric: "96.4% live",
    rows: ["Grade 8 scanned", "Faculty sync", "Parent alert"],
  },
  {
    icon: CreditCard,
    title: "Finance",
    description: "Fees, dues, receipts, payment gateway settlement.",
    x: "66%",
    y: "18%",
    metric: "2.4Cr YTD",
    rows: ["Razorpay settled", "Scholarship mapped", "Due notice queued"],
  },
  {
    icon: FileText,
    title: "Academics",
    description: "Subjects, lesson plans, assignments, performance records.",
    x: "46%",
    y: "44%",
    metric: "18 plans",
    rows: ["Unit published", "Assignment live", "Rubric attached"],
  },
  {
    icon: Bus,
    title: "Transport",
    description: "Routes, stops, vehicles, student mapping.",
    x: "13%",
    y: "70%",
    metric: "27 routes",
    rows: ["Route B updated", "Driver roster", "Stop capacity"],
  },
  {
    icon: Briefcase,
    title: "HR",
    description: "Staff records, payroll, leaves, permissions.",
    x: "66%",
    y: "69%",
    metric: "184 staff",
    rows: ["Leave approved", "Payroll draft", "Role permission"],
  },
  {
    icon: CalendarDays,
    title: "Examinations",
    description: "Schedules, grading, marks entry, report cards.",
    x: "82%",
    y: "45%",
    metric: "14 exams",
    rows: ["Hall ticket", "Marks lock", "Report card"],
  },
  {
    icon: MessageSquare,
    title: "Communication",
    description: "SMS, email, push notifications, parent updates.",
    x: "34%",
    y: "78%",
    metric: "12k sends",
    rows: ["Fee reminder", "Bus update", "Exam circular"],
  },
];

export function ModulesGrid() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(modules[3]);

  return (
    <section id="modules" className="section-padding relative overflow-hidden bg-sage-300">
      <div className="section-marker absolute left-0 top-8">MAP</div>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h2 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] text-[#1B203D] lg:text-7xl">
              Every module behaves like a connected campus subsystem.
            </h2>
          </div>
          <p className="max-w-xl font-bold text-xl leading-8 text-[#1B203D]/80 lg:justify-self-end">
            Hover any node to expand it into a live interface preview. The map
            shows how admissions, attendance, finance, academics, transport, HR,
            examinations, and communication share one data spine.
          </p>
        </div>

        {/* Mobile View: Grid of Modules */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:hidden">
          {modules.map((mod) => (
            <button
              key={mod.title}
              type="button"
              onClick={() => setActive(mod)}
              className={`flex flex-col items-start gap-2 rounded-xl p-3 text-left shadow-sm transition-all border ${
                active.title === mod.title
                  ? "border-brand-500 bg-white shadow-md ring-1 ring-brand-500"
                  : "border-white/60 bg-white/40 hover:bg-white/80"
              }`}
            >
              <mod.icon className="h-5 w-5 text-brand-500" />
              <div>
                <span className="block font-mono text-[9px] uppercase text-[#1B203D]">
                  {mod.title}
                </span>
                <span className="font-mono text-[8px] text-brand-500">
                  {mod.metric}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="relative mt-4 md:mt-16">
          {/* Desktop View: Map */}
          <div className="relative hidden min-h-[720px] w-full overflow-hidden rounded-3xl border border-white/60 bg-transparent shadow-sm md:block">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 1200 720"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden
            >
              {[
                "M185 178 C320 70 450 240 554 325 C674 425 790 134 872 135",
                "M554 325 C370 350 257 438 187 560",
                "M554 325 C704 330 846 320 1000 338",
                "M554 325 C490 480 515 560 430 620",
                "M554 325 C686 478 704 525 810 555",
              ].map((path, index) => (
                <motion.path
                  key={path}
                  d={path}
                  stroke="#2F80ED"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                  strokeDasharray="10 12"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: index * 0.08, duration: 1.25 }}
                />
              ))}
            </svg>

            {modules.map((mod) => (
              <motion.button
                key={mod.title}
                type="button"
                onMouseEnter={() => setActive(mod)}
                onFocus={() => setActive(mod)}
                onClick={() => setActive(mod)}
                className="group absolute z-10 flex min-w-40 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-md transition-all border border-white/80 hover:z-20 hover:shadow-lg"
                style={{ left: mod.x, top: mod.y }}
                animate={{
                  scale: active.title === mod.title ? 1.08 : 1,
                  zIndex: active.title === mod.title ? 20 : 10,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              >
                <mod.icon className="h-5 w-5 shrink-0 text-brand-500" />
                <span>
                  <span className="block font-mono text-[10px] uppercase text-[#1B203D]">
                    {mod.title}
                  </span>
                  <span className="font-mono text-[9px] text-brand-500">
                    {mod.metric}
                  </span>
                </span>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              className="relative mx-auto mt-6 w-full md:absolute md:bottom-6 md:right-6 md:mt-0 z-30 md:w-[min(92%,430px)] rounded-3xl bg-white/90 p-6 shadow-2xl border border-white/80 backdrop-blur-2xl lg:right-12"
              initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#1B203D]">
                    {active.title}
                  </h3>
                </div>
                <active.icon className="h-6 w-6 md:h-7 md:w-7 text-brand-500" />
              </div>
              <p className="mt-2 md:mt-3 text-sm leading-6 text-[#1B203D]/70">
                {active.description}
              </p>
              <div className="mt-4 md:mt-6 space-y-2 md:space-y-3">
                {active.rows.map((row, index) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-xl border border-[#1B203D]/5 bg-white px-3 py-2 md:px-4 md:py-3 shadow-sm"
                  >
                    <span className="text-xs md:text-sm font-medium text-[#1B203D]/80">{row}</span>
                    <span className="font-mono text-[9px] md:text-[10px] text-brand-500">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
