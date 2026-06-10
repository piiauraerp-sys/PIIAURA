"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

const benefits = [
  "Unified single login",
  "333+ features included",
  "Live sandbox access",
  "24-hour setup guarantee",
  "Dedicated onboarding support",
];

const timeSlots = ["10:00 AM", "02:00 PM", "04:30 PM"];

type DemoModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DemoModal({ open, onOpenChange }: DemoModalProps) {
  const reducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [studentSize, setStudentSize] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSubmitted(false);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border-0 p-0 shadow-2xl outline-none">
          <Dialog.Title className="sr-only">Book Your Free Demo Session</Dialog.Title>
          <div className="grid max-h-[90vh] grid-cols-1 overflow-y-auto md:grid-cols-2">
            <div className="flex flex-col justify-between bg-brand-600 p-10 text-white">
              <div>
                <p className="font-display text-2xl font-bold">Pii Aura</p>
                <p className="mt-2 text-brand-100">
                  Smarter ERP. Stronger Education.
                </p>
                <ul className="mt-8 space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-200" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="tel:+917989995014"
                className="mt-8 text-sm font-medium text-brand-100 hover:text-white"
              >
                +91 79899 95014
              </a>
            </div>

            <div className="relative bg-white p-10">
              <Dialog.Close
                className="absolute right-4 top-4 rounded-lg p-1 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>

              {submitted ? (
                <motion.div
                  className="flex min-h-[400px] flex-col items-center justify-center text-center"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle2 className="mb-4 h-16 w-16 text-green-500" />
                  <p className="font-display text-xl font-semibold text-gray-900">
                    Session Confirmed!
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-gray-500">
                    Our team will reach you within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-gray-900">
                    Book Your Free Demo Session
                  </h2>
                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="full-name" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Official Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="institution" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Institution Name
                      </label>
                      <input
                        id="institution"
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Student Size
                      </label>
                      <Select.Root value={studentSize} onValueChange={setStudentSize}>
                        <Select.Trigger className="flex w-full items-center justify-between rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100">
                          <Select.Value placeholder="Select student network size" />
                          <Select.Icon>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content className="z-[60] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg">
                            <Select.Viewport className="p-1">
                              {[
                                "100–500",
                                "500–1500",
                                "1500–5000",
                                "5000+ Student Network",
                              ].map((option) => (
                                <Select.Item
                                  key={option}
                                  value={option}
                                  className="cursor-pointer rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-brand-50 data-[highlighted]:text-brand-600"
                                >
                                  <Select.ItemText>{option}</Select.ItemText>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Preferred Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <p className="mb-2 text-sm font-medium text-gray-700">
                        Preferred Time
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPreferredTime(slot)}
                            className={cn(
                              "rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                              preferredTime === slot
                                ? "border-brand-600 bg-brand-600 text-white"
                                : "border-gray-200 text-gray-600 hover:border-brand-300",
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="mt-6 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
                    >
                      Confirm Demo Session →
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
