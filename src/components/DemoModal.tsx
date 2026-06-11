"use client";

import { useState } from "react";
import Image from "next/image";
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
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [studentSize, setStudentSize] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!fullName || !phoneNumber || !email) {
      alert("Please fill out your name, phone number, and email.");
      return;
    }

    setIsSubmitting(true);

    try {
      const scriptURL =
        "https://script.google.com/macros/s/AKfycbxJkMhhHqnLONUaD7Lw3gQqyBdBtHrjCmLSu0h4nCCZglmDs738LijjbuCDRcdWykYnoQ/exec";

      await new Promise<void>((resolve, reject) => {
        const iframeName = `gsheet_${Date.now()}`;
        const iframe = document.createElement("iframe");
        iframe.name = iframeName;
        iframe.style.display = "none";
        document.body.appendChild(iframe);

        const form = document.createElement("form");
        form.method = "POST";
        form.action = scriptURL;
        form.target = iframeName;
        form.style.display = "none";

        const fields: Record<string, string> = {
          FullName: fullName,
          PhoneNumber: phoneNumber,
          Email: email,
          Institution: institution,
          StudentSize: studentSize,
          PreferredDate: preferredDate,
          PreferredTime: preferredTime,
        };

        Object.entries(fields).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });

        const cleanup = () => {
          form.remove();
          iframe.remove();
        };

        iframe.onload = () => {
          cleanup();
          resolve();
        };

        iframe.onerror = () => {
          cleanup();
          reject(new Error("Form submission failed"));
        };

        document.body.appendChild(form);
        form.submit();

        window.setTimeout(() => {
          cleanup();
          resolve();
        }, 2000);
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form", error);
      alert("There was an issue submitting the form. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setPhoneNumber("");
    setEmail("");
    setInstitution("");
    setStudentSize("");
    setPreferredDate("");
    setPreferredTime("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSubmitted(false);
      resetForm();
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-gray-950/42 data-[state=open]:animate-fade-in" />
        <Dialog.Content className="os-panel fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden p-0 outline-none">
          <Dialog.Title className="sr-only">Book Your Free Demo Session</Dialog.Title>
          <div className="grid max-h-[90vh] grid-cols-1 overflow-y-auto md:grid-cols-2">
            <div className="relative flex flex-col justify-between overflow-hidden bg-brand-600 p-10 text-white">
              <div>
                <Image
                  src="/logo-main.png"
                  alt="Pii Aura Logo"
                  width={64}
                  height={64}
                  className="relative object-contain rounded-xl overflow-hidden"
                />
                <p className="relative mt-2 font-mono text-[10px] uppercase text-brand-100">
                  Educational Operating System
                </p>
                <ul className="relative mt-8 space-y-4">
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
                className="relative mt-8 font-mono text-xs text-brand-100 hover:text-white"
              >
                +91 79899 95014
              </a>
            </div>

            <div className="relative bg-white p-10">
              <Dialog.Close
                className="absolute right-4 top-4 p-1 text-gray-400 hover:bg-brand-50 hover:text-brand-600"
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
                  <CheckCircle2 className="mb-4 h-16 w-16 text-brand-600" />
                  <p className="font-display text-xl font-semibold text-gray-950">
                    Session Confirmed!
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-gray-500">
                    Our team will reach you within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-display text-3xl font-semibold text-gray-950">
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
                        className="w-full border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+91"
                        className="w-full border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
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
                        className="w-full border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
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
                        className="w-full border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Student Size
                      </label>
                      <Select.Root value={studentSize} onValueChange={setStudentSize}>
                        <Select.Trigger className="flex w-full items-center justify-between border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100">
                          <Select.Value placeholder="Select student network size" />
                          <Select.Icon>
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content className="z-[60] overflow-hidden border border-brand-100 bg-white shadow-lg">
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
                                  className="cursor-pointer px-3 py-2 text-sm outline-none data-[highlighted]:bg-brand-50 data-[highlighted]:text-brand-600"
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
                        className="w-full border border-brand-100 px-4 py-2.5 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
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
                              "border px-4 py-2 font-mono text-xs transition-colors",
                              preferredTime === slot
                                ? "border-brand-600 bg-brand-600 text-white"
                                : "border-brand-100 text-gray-600 hover:border-brand-600",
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
                      disabled={isSubmitting}
                      className={cn(
                        "mt-6 w-full py-3 font-mono text-xs uppercase text-white transition-colors",
                        isSubmitting ? "bg-brand-400 cursor-not-allowed" : "bg-brand-600 hover:bg-brand-700"
                      )}
                    >
                      {isSubmitting ? "Submitting..." : "Confirm Demo Session"}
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
