import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { AUDIENCES } from "@/lib/site";
import { AUDIENCE_ICONS, IconArrowRight } from "./icons";

export default function Audiences() {
  return (
    <section id="who-we-serve" className="grain bg-ivory-deep" aria-label="Who we work with">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>06 — Who We Work With</span>
          <span className="hidden sm:block">Homes to Enterprises</span>
        </Reveal>

        <SectionHeading
          index="07"
          eyebrow="Who we work with"
          title={
            <>
              Built for Every
              <br />
              <span className="italic text-terracotta">Kind of Space.</span>
            </>
          }
          lead="From a single room refresh to full-scale commercial finishing, Nikhil Paint offers individual and professional project solutions with the same standard of care."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => {
            const Icon = AUDIENCE_ICONS[i];
            return (
              <Reveal key={a.title} delay={(i % 4) * 80} className="bg-ivory">
                <div className="group flex h-full flex-col bg-ivory p-7 transition-colors duration-500 hover:bg-ivory-deep">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-walnut/30 text-walnut transition-colors duration-500 group-hover:bg-walnut group-hover:text-ivory">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="font-serif-display mt-5 text-[1.45rem] font-medium text-charcoal">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-mist">{a.text}</p>
                </div>
              </Reveal>
            );
          })}

          {/* Closing accent tile */}
          <Reveal delay={240} className="bg-charcoal">
            <a
              href="#contact"
              className="group flex h-full flex-col justify-between bg-charcoal p-7 text-ivory"
            >
              <p className="font-serif-display text-[1.45rem] font-medium italic leading-snug">
                One team for homes, offices and everything in between.
              </p>
              <span className="mt-6 inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.2em] text-sand uppercase">
                Start a conversation
                <IconArrowRight className="h-4.5 w-4.5 transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
