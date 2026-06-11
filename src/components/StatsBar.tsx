import { AnimatedCounter } from "@/components/AnimatedCounter";

const stats = [
  { target: 333, suffix: "+", label: "System Features", code: "feature.surface" },
  { target: 6, suffix: "", label: "User Role Portals", code: "role.layers" },
  { target: 100, suffix: "%", label: "Cloud Native", code: "cloud.mode" },
  {
    target: 1.5,
    suffix: "s",
    label: "Avg. Page Load",
    decimals: 1,
    code: "response.time",
  },
];

export function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-transparent py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white p-8 shadow-md md:p-12">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1B203D]/10">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="relative flex flex-col justify-center py-6 sm:px-8 md:py-0"
              >
                <p className="font-mono text-[10px] uppercase text-brand-500">
                  {stat.code}
                </p>
                <p className="mt-6 font-mono text-[clamp(3rem,8vw,4.5rem)] tracking-tighter font-extrabold leading-none text-[#1B203D] whitespace-nowrap">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>
                <p className="mt-4 max-w-40 text-sm md:text-base leading-6 text-[#1B203D]/70">
                  {stat.label}
                </p>
                <span className="absolute bottom-0 right-0 hidden font-mono text-xs text-brand-500/50 md:block">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
