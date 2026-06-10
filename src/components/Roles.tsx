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

const roles = [
  {
    id: "owner",
    label: "Platform Owner",
    icon: Building2,
    iconBg: "bg-brand-100",
    iconColor: "text-brand-600",
    title: "Platform Owner",
    subtitle: "Complete institutional oversight",
    description:
      "Monitor every branch, track revenue, and make data-driven decisions from a single executive dashboard with real-time KPIs.",
    portal: "Executive Command Center",
  },
  {
    id: "super-admin",
    label: "Super Admin",
    icon: Shield,
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    title: "Super Admin",
    subtitle: "System-wide configuration",
    description:
      "Configure academic years, manage user permissions, set up fee structures, and control system-wide policies across all branches.",
    portal: "Admin Control Panel",
  },
  {
    id: "branch-admin",
    label: "Branch Admin",
    icon: UserCog,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    title: "Branch Admin",
    subtitle: "Campus-level management",
    description:
      "Manage day-to-day operations for your campus — admissions, staff, student records, and local reporting without IT dependency.",
    portal: "Branch Operations Hub",
  },
  {
    id: "faculty",
    label: "Faculty",
    icon: GraduationCap,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    title: "Faculty",
    subtitle: "Teaching and assessment tools",
    description:
      "Mark attendance, upload assignments, enter grades, and communicate with students and parents — all from one intuitive portal.",
    portal: "Faculty Workspace",
  },
  {
    id: "student",
    label: "Student",
    icon: User,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Student",
    subtitle: "Academic self-service",
    description:
      "View timetables, check attendance, download report cards, submit assignments, and pay fees from a mobile-first student portal.",
    portal: "Student Portal",
  },
  {
    id: "parent",
    label: "Parent",
    icon: Users,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    title: "Parent",
    subtitle: "Stay connected to your child",
    description:
      "Receive real-time attendance alerts, fee reminders, exam schedules, and direct messages from teachers — on any device.",
    portal: "Parent Connect App",
  },
];

export function Roles() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("owner");
  const activeRole = roles.find((r) => r.id === activeTab) ?? roles[0];

  return (
    <section id="roles" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-3xl font-bold text-gray-900 lg:text-4xl">
          Built for Every Role in Your Institution
        </h2>

        <Tabs.Root
          value={activeTab}
          onValueChange={setActiveTab}
          className="mt-12"
        >
          <Tabs.List className="flex flex-wrap justify-center gap-2 rounded-2xl bg-gray-50 p-1.5">
            {roles.map((role) => (
              <Tabs.Trigger
                key={role.id}
                value={role.id}
                className="rounded-xl px-4 py-2 text-sm font-medium text-gray-500 transition-all data-[state=active]:bg-white data-[state=active]:text-brand-600 data-[state=active]:shadow-sm"
              >
                {role.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="relative mt-10 min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2"
              >
                <div>
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full ${activeRole.iconBg}`}
                  >
                    <activeRole.icon
                      className={`h-8 w-8 ${activeRole.iconColor}`}
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-gray-900">
                    {activeRole.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-gray-400">
                    {activeRole.subtitle}
                  </p>
                  <p className="mt-4 leading-relaxed text-gray-500">
                    {activeRole.description}
                  </p>
                </div>
                <div className="flex h-64 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 text-sm text-gray-300">
                  {activeRole.portal}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
