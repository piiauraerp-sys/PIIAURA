"use client";

import {
  Briefcase,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  FileText,
  LineChart,
  MessageSquare,
  UserPlus,
} from "lucide-react";

const modules = [
  {
    icon: UserPlus,
    title: "Admissions Hub",
    description: "Online applications, merit lists, and enrollment workflows.",
  },
  {
    icon: CalendarDays,
    title: "Schedules and Timetables",
    description: "Auto-generated timetables with conflict resolution.",
  },
  {
    icon: ClipboardCheck,
    title: "Smart Attendance",
    description: "Biometric, RFID, and mobile attendance tracking.",
  },
  {
    icon: FileText,
    title: "Examinations Center",
    description: "Exam scheduling, grading, and report card generation.",
  },
  {
    icon: CreditCard,
    title: "Fee Collection Desk",
    description: "Online payments via Razorpay and Stripe integration.",
  },
  {
    icon: Briefcase,
    title: "HR and Payroll Hub",
    description: "Staff management, payroll, and leave tracking.",
  },
  {
    icon: MessageSquare,
    title: "Broadcasting Center",
    description: "SMS, email, and push notifications to parents.",
  },
  {
    icon: LineChart,
    title: "Executive Reports",
    description: "Real-time dashboards and compliance reports.",
  },
];

export function ModulesGrid() {
  return (
    <section id="modules" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
          333 SYSTEM FEATURES
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-gray-900 lg:text-4xl">
          Built for Every Operation Your Institution Runs
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
          A unified engine replacing 20+ disconnected systems. Click any module
          to explore.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {modules.map((mod) => (
            <button
              key={mod.title}
              type="button"
              className="group cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 text-left transition-all duration-200 hover:scale-[1.02] hover:border-brand-100 hover:shadow-card-hover"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                <mod.icon className="h-5 w-5 text-brand-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{mod.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                {mod.description}
              </p>
              <span className="mt-3 inline-block text-xs text-brand-400 transition-all group-hover:translate-x-1 group-hover:text-brand-600">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
