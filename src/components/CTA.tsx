"use client";

import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function CTA() {
  const { openDemo } = useDemoModal();

  return (
    <section className="section-padding bg-white">
      <div
        className="mx-auto max-w-7xl text-center"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #eef2ff 0%, transparent 70%)",
        }}
      >
        <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold text-gray-900 lg:text-5xl">
          Ready to Unify Your Campus Infrastructure?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
          Join forward-thinking institutions scaling operations, accelerating
          fee collections, and enhancing academic productivity.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={openDemo}
            className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Schedule Free Guided Tour →
          </button>
          <a
            href="tel:+917989995014"
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:border-brand-300 hover:text-brand-600"
          >
            Call +91 79899 95014
          </a>
        </div>
      </div>
    </section>
  );
}
