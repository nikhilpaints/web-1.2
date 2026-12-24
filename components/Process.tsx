"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROCESS_STEPS } from "@/lib/site";

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = lineRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setDrawn(true);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="grain bg-ivory-deep" aria-label="Our working process">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>08 — Our Working Process</span>
          <span className="hidden sm:block">Four Considered Steps</span>
        </Reveal>

        <SectionHeading
          index="09"
          eyebrow="How we work"
          title={
            <>
              From Your Vision
              <br />
              <span className="italic text-terracotta">to the Final Finish.</span>
            </>
          }
        />

        {/* Horizontal timeline (desktop) */}
        <div ref={lineRef} className="relative mt-16 hidden lg:block">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[26px] h-px bg-charcoal/15" />
          <div
            aria-hidden="true"
            className={`timeline-progress absolute left-0 right-0 top-[26px] h-px bg-terracotta ${drawn ? "is-visible" : ""}`}
          />
          <div className="grid grid-cols-4 gap-8">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 160}>
                <div className="relative pt-14">
                  <span
                    className={`absolute left-0 top-[19px] flex h-[15px] w-[15px] items-center justify-center rounded-full border transition-colors duration-700 ${
                      drawn ? "border-terracotta bg-terracotta" : "border-charcoal/30 bg-ivory-deep"
                    }`}
                    style={{ transitionDelay: `${i * 380}ms` }}
                    aria-hidden="true"
                  />
                  <p className="font-serif-display text-sm italic tracking-wide text-terracotta">
                    Step {s.step}
                  </p>
                  <h3 className="font-serif-display mt-2 text-[1.7rem] font-medium text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-charcoal-mist">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Vertical timeline (mobile / tablet) */}
        <div className="relative mt-14 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-6 left-[7px] top-6 w-px bg-charcoal/15" />
          <div
            aria-hidden="true"
            className={`absolute left-[7px] top-6 w-px origin-top bg-terracotta transition-[height] duration-1000 ${drawn ? "h-[calc(100%-3rem)]" : "h-0"}`}
          />
          <div className="flex flex-col gap-10">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 100}>
                <div className="relative pl-10">
                  <span
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-terracotta bg-terracotta"
                    aria-hidden="true"
                  />
                  <p className="font-serif-display text-sm italic tracking-wide text-terracotta">
                    Step {s.step}
                  </p>
                  <h3 className="font-serif-display mt-1.5 text-[1.6rem] font-medium text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.75] text-charcoal-mist">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
