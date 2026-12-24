"use client";

import { useEffect, useRef, useState } from "react";

type StatsCounterProps = {
  value: number;
  suffix?: string;
  label: string;
};

/** Animates once when entering the viewport; static under reduced motion. */
export default function StatsCounter({ value, suffix = "", label }: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1400;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplay(Math.round(eased * value));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="px-3 text-center sm:px-5 sm:text-left">
      <p className="font-serif-display text-4xl font-medium text-charcoal tabular-nums sm:text-[2.9rem] lg:text-[3.1rem]">
        {display}
        {suffix}
      </p>
      <p className="mt-1.5 text-[11px] leading-snug tracking-[0.18em] text-charcoal-mist uppercase">
        {label}
      </p>
    </div>
  );
}
