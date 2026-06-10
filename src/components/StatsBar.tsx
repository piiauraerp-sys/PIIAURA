import { AnimatedCounter } from "@/components/AnimatedCounter";

const stats = [
  { target: 333, suffix: "+", label: "System Features" },
  { target: 6, suffix: "", label: "User Role Portals" },
  { target: 100, suffix: "%", label: "Cloud Native" },
  { target: 1.5, suffix: "s", label: "Avg. Page Load", decimals: 1 },
];

export function StatsBar() {
  return (
    <section className="bg-brand-600 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 text-center text-white md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-5xl font-bold">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="mt-2 text-sm font-medium text-brand-200">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
