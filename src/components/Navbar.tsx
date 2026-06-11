"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const navLinks = [
  { label: "Architecture", href: "#features" },
  { label: "Ecosystem", href: "#modules" },
  { label: "Schools", href: "#for-schools" },
  { label: "Colleges", href: "#for-colleges" },
  { label: "Command", href: "#roles" },
];

export function Navbar() {
  const { openDemo } = useDemoModal();
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
    if (latest < 60) {
      setVisible(true);
    } else if (latest > lastScrollY) {
      setVisible(false);
    } else {
      setVisible(true);
    }
    setLastScrollY(latest);
  });

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2 rounded-[2.5rem] border transition-all duration-300",
          scrolled
            ? "top-4 border-[#1B203D]/10 bg-white/95 shadow-lg backdrop-blur-2xl"
            : "top-6 border-[#1B203D]/5 bg-white/70 shadow-sm backdrop-blur-xl",
        )}
        initial={false}
        animate={{ y: visible ? 0 : -100 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.3, ease: "easeInOut" }
        }
      >
        <nav
          className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo-main.png"
              alt="Pii Aura Logo"
              width={48}
              height={48}
              priority
              className="object-contain rounded-xl overflow-hidden"
            />
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-medium text-[#1B203D]/70 transition-colors hover:text-brand-500"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openDemo}
              className="hidden rounded-xl bg-brand-500 px-5 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 sm:inline-flex"
            >
              Request Access
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="p-2 text-gray-700 md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-2xl md:hidden"
            initial={reducedMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={reducedMotion ? undefined : { y: "-100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between px-4 py-4">
              <Image
                src="/logo-main.png"
                alt="Pii Aura Logo"
                width={48}
                height={48}
                className="object-contain rounded-lg overflow-hidden"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-[#1B203D]"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col gap-2 px-6 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/40 px-1 py-5 font-display text-4xl font-extrabold text-[#1B203D]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDemo();
                }}
                className="mt-6 rounded-xl bg-brand-500 px-5 py-4 font-sans text-sm font-semibold text-white hover:bg-brand-600 shadow-sm"
              >
                Request Access
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
