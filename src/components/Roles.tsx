"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Shield,
  User,
  UserCog,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const roles = [
  {
    id: "owner",
    label: "Owner",
    icon: Building2,
    title: "Platform Owner",
    subtitle: "Complete institutional oversight",
    description:
      "Monitor every branch, track revenue, and make data-driven decisions from a single executive dashboard with real-time KPIs.",
    portal: "Executive Command Center",
    data: ["Branch Health", "Revenue Flow", "Risk Queue"],
    features: ["Cross-campus analytics", "Revenue forecasting", "Global policy control", "Stakeholder reporting"],
    metrics: [{ label: "Active Campuses", value: "12" }, { label: "Total Revenue", value: "$4.2M" }],
  },
  {
    id: "super-admin",
    label: "Super Admin",
    icon: Shield,
    title: "Super Admin",
    subtitle: "System-wide configuration",
    description:
      "Configure academic years, manage user permissions, set up fee structures, and control system-wide policies across all branches.",
    portal: "Admin Control Panel",
    data: ["Policy Sync", "Role Matrix", "Fee Logic"],
    features: ["Role-based access control", "Academic year setup", "System audit logs", "Global integrations"],
    metrics: [{ label: "Active Users", value: "14,020" }, { label: "System Health", value: "99.9%" }],
  },
  {
    id: "branch-admin",
    label: "Branch Admin",
    icon: UserCog,
    title: "Branch Admin",
    subtitle: "Campus-level management",
    description:
      "Manage day-to-day operations for your campus, admissions, staff, student records, and local reporting without IT dependency.",
    portal: "Branch Operations Hub",
    data: ["Campus Ops", "Records Live", "Alerts Open"],
    features: ["Admission pipeline", "Staff attendance", "Campus reporting", "Inventory management"],
    metrics: [{ label: "Enrolled Students", value: "2,450" }, { label: "Staff Members", value: "145" }],
  },
  {
    id: "faculty",
    label: "Faculty",
    icon: GraduationCap,
    title: "Faculty",
    subtitle: "Teaching and assessment tools",
    description:
      "Mark attendance, upload assignments, enter grades, and communicate with students and parents from one intuitive portal.",
    portal: "Faculty Workspace",
    data: ["Attendance", "Gradebook", "Assignments"],
    features: ["Digital gradebook", "Automated attendance", "Lesson planning", "Parent communication"],
    metrics: [{ label: "Classes Today", value: "5" }, { label: "Pending Grades", value: "24" }],
  },
  {
    id: "student",
    label: "Student",
    icon: User,
    title: "Student",
    subtitle: "Academic self-service",
    description:
      "View timetables, check attendance, download report cards, submit assignments, and pay fees from a mobile-first student portal.",
    portal: "Student Portal",
    data: ["Timetable", "Fees Due", "Results"],
    features: ["Live timetable", "Assignment submission", "Online fee payment", "Result tracking"],
    metrics: [{ label: "Overall Attendance", value: "94%" }, { label: "Upcoming Exams", value: "3" }],
  },
  {
    id: "parent",
    label: "Parent",
    icon: Users,
    title: "Parent",
    subtitle: "Stay connected to your child",
    description:
      "Receive real-time attendance alerts, fee reminders, exam schedules, and direct messages from teachers on any device.",
    portal: "Parent Connect App",
    data: ["Alerts", "Messages", "Payments"],
    features: ["Real-time notifications", "Fee payment gateway", "Teacher messaging", "Performance tracking"],
    metrics: [{ label: "Unread Messages", value: "2" }, { label: "Fees Due", value: "$0" }],
  },
];

export function Roles() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("owner");
  const activeRole = roles.find((r) => r.id === activeTab) ?? roles[0];

  return (
    <section id="roles" className="section-padding bg-sage-300">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="mt-5 font-display text-4xl font-extrabold text-[#1B203D] lg:text-6xl">
            Command centers for every role.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-bold leading-relaxed text-[#1B203D]/80">
            Pii Aura doesn&apos;t just show data—it shapes it around the user.
            Administrators get global controls, teachers get classroom focus,
            and parents get instant updates.
          </p>
        </div>

        <Tabs.Root
          value={activeTab}
          onValueChange={setActiveTab}
          className="mt-14"
        >
          <Tabs.List className="flex flex-wrap justify-center gap-2 py-4">
            {roles.map((role) => (
              <Tabs.Trigger
                key={role.id}
                value={role.id}
                className="rounded-full px-6 py-3 text-sm font-bold text-[#1B203D]/70 transition-all data-[state=active]:bg-brand-500 data-[state=active]:text-white data-[state=inactive]:hover:bg-white/50 border border-transparent data-[state=inactive]:border-white/80"
              >
                {role.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="relative mt-8 min-h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: reducedMotion ? 0 : 0.28 }}
                className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
              >
                <div className="pt-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-white/80">
                    <activeRole.icon className="h-8 w-8 text-brand-500" />
                  </div>
                  <h3 className="mt-8 font-display text-5xl font-extrabold leading-none text-[#1B203D]">
                    {activeRole.title}
                  </h3>
                  <p className="mt-4 text-xl font-bold text-[#1B203D]/60">
                    {activeRole.subtitle}
                  </p>
                  <p className="mt-6 max-w-lg text-lg font-semibold leading-relaxed text-[#1B203D]/80">
                    {activeRole.description}
                  </p>
                </div>

                <div className="relative min-h-[430px] overflow-hidden p-8 rounded-3xl border border-white/80 bg-white/90 shadow-2xl backdrop-blur-xl">
                  <div className="relative flex items-start justify-between border-b border-[#1B203D]/10 pb-6">
                    <div>
                      <p className="font-display text-4xl font-extrabold text-[#1B203D]">
                        {activeRole.portal}
                      </p>
                    </div>
                  </div>
                  <div className="relative mt-8 grid gap-6 md:grid-cols-3">
                    {activeRole.data.map((item, index) => (
                      <motion.div
                        key={item}
                        className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm"
                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.07 }}
                      >
                        <p className="text-sm font-bold text-[#1B203D]/70 uppercase tracking-wide">
                          {item}
                        </p>
                        <div className="mt-6 h-20 border-l border-brand-200 pl-4">
                          <motion.div
                            className="h-2 rounded-full bg-brand-500"
                            initial={reducedMotion ? false : { width: 0 }}
                            animate={{ width: `${72 + index * 8}%` }}
                            transition={{ delay: 0.15 + index * 0.08 }}
                          />
                          <div className="mt-4 space-y-2">
                            <div className="h-1.5 rounded-full w-3/4 bg-[#1B203D]/10" />
                            <div className="h-1.5 rounded-full w-1/2 bg-[#1B203D]/10" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="relative mt-8 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm">
                    <p className="text-sm font-bold text-[#1B203D]/70 uppercase tracking-wide">
                      Recent Actions
                    </p>
                    <div className="mt-5 grid gap-3">
                      {["Approve", "Review", "Broadcast", "Export"].map(
                        (task, index) => (
                          <div
                            key={task}
                            className="flex items-center justify-between rounded-xl bg-white border border-[#1B203D]/5 px-4 py-3 shadow-sm"
                          >
                            <span className="text-base font-bold text-[#1B203D]">
                              {task} {activeRole.label} action
                            </span>
                            <span className="font-mono text-xs font-bold text-[#1B203D]/40">
                              0{index + 1}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
