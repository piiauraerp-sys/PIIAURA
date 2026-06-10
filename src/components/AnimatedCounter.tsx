"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

type AnimatedCounterProps = {
  target: number;
  suffix?: string;
  decimals?: number;
};

export function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;

    const duration = 1800;
    const steps = Math.ceil(duration / 16);
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      current = Math.min(target, increment * step);
      setCount(current);

      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, target]);

  const display =
    decimals > 0 ? count.toFixed(decimals) : Math.round(count).toString();

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
