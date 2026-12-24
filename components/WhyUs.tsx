import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { WHY_US } from "@/lib/site";
import { WHY_ICONS } from "./icons";

export default function WhyUs() {
  return (
    <section id="why-us" className="grain bg-ivory" aria-label="Why choose Nikhil Paint">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>07 — Why Choose Nikhil Paint</span>
          <span className="hidden sm:block">Our Promise</span>
        </Reveal>

        <SectionHeading
          index="08"
          eyebrow="Why choose us"
          title={
            <>
              Quality You Can See.
              <br />
              <span className="italic text-terracotta">Trust You Can Feel.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
          {WHY_US.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <div className="group border-t border-charcoal/15 pt-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-terracotta/35 text-terracotta transition-colors duration-500 group-hover:bg-terracotta group-hover:text-ivory">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif-display text-lg italic text-charcoal/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif-display mt-5 text-[1.55rem] font-medium leading-snug text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.75] text-charcoal-mist">{item.text}</p>
                </div>
              </Reveal>
            );
          })}

          {/* CTA cell to complete the grid */}
          <Reveal delay={180}>
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between rounded-sm bg-terracotta p-7 text-ivory transition-colors duration-500 hover:bg-terracotta-deep"
            >
              <p className="font-serif-display text-[1.55rem] font-medium italic leading-snug">
                Experience the difference on your own walls.
              </p>
              <span className="mt-5 text-[12px] font-semibold tracking-[0.2em] uppercase">
                Get a Free Quote →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
