"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Editorial parallax band with a quote. Parallax is subtle and disabled
 * when reduced motion is preferred.
 */
export default function ParallaxBand() {
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const node = imgWrapRef.current;
    if (!node) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top < vh && rect.bottom > 0) {
          // progress -1..1 across the viewport
          const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
          node.style.setProperty("--parallax-y", `${progress * 42}px`);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label="Brand statement" className="relative overflow-hidden bg-charcoal">
      <div ref={imgWrapRef} className="parallax-img absolute inset-0 -top-[60px] -bottom-[60px]">
        <Image
          src="/images/parallax.jpg"
          alt="Warm modern residence facade with wood cladding in soft daylight"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/60" aria-hidden="true" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-28 text-center sm:px-8 lg:py-40">
        <p className="eyebrow text-sand">Nikhil Paint — Alwar, Rajasthan</p>
        <p className="font-serif-display mt-6 text-balance text-4xl font-medium italic leading-[1.25] text-ivory sm:text-5xl lg:text-[3.6rem]">
          &ldquo;Every Surface. A Beautiful Finish.&rdquo;
        </p>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/75">
          A promise we make on every wall, every door and every polish we
          deliver — in homes, offices and everything between.
        </p>
      </div>
    </section>
  );
}
