import Image from "next/image";
import { SITE } from "@/lib/site";
import { IconPin } from "./icons";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-charcoal" aria-label="Introduction">
      {/* Background image with 8s cinematic zoom */}
      <div className="absolute inset-0">
        <div className="hero-zoom absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Sunlit luxury living room with textured plaster walls, polished wooden floor and elegant furniture"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* Legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-charcoal/25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/45 via-transparent to-transparent" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <p className="hero-fade eyebrow flex items-center gap-3 text-sand" style={{ animationDelay: "150ms" }}>
          <span aria-hidden="true" className="h-px w-10 bg-sand/60" />
          Paint • Polish • Premium Finishes
        </p>

        <h1 style={{ animationDelay: "300ms" }} className="hero-fade font-serif-display mt-6 max-w-4xl text-balance font-medium leading-[1.05] text-ivory text-[2.75rem] sm:text-6xl lg:text-[4.6rem]">
          Transforming Spaces.
          <br />
          <span className="italic text-sand">Perfecting Every Finish.</span>
        </h1>

        <p style={{ animationDelay: "480ms" }} className="hero-fade mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/85 sm:text-lg">
          From vibrant walls to timeless wood finishes, Nikhil Paint brings
          quality, craftsmanship and care to every surface.
        </p>

        <div style={{ animationDelay: "640ms" }} className="hero-fade mt-9 flex flex-wrap items-center gap-4">
          <a href="#contact" className="btn btn-primary px-8 py-3.5 text-sm">
            Get a Free Quote
          </a>
          <a href="#projects" className="btn btn-outline-dark px-8 py-3.5 text-sm">
            Explore Our Work
          </a>
        </div>

        {/* Bottom meta row */}
        <div style={{ animationDelay: "820ms" }} className="hero-fade mt-12 flex flex-col gap-4 border-t border-ivory/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[13px] tracking-[0.14em] text-ivory/75 uppercase">
            <IconPin className="h-4 w-4 text-sand" />
            Based in {SITE.location.replace(", India", "")}
          </p>
          <p className="text-[13px] tracking-[0.14em] text-ivory/75 uppercase">
            <span className="text-sand">100+</span> Projects Completed
            <span className="mx-3 text-ivory/30" aria-hidden="true">|</span>
            <span className="text-sand">2</span> Years of Craftsmanship
          </p>
        </div>
      </div>
    </section>
  );
}
