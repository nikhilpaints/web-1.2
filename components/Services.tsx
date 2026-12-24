import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SERVICES, waLink } from "@/lib/site";
import { IconArrowUpRight, IconWhatsApp } from "./icons";

export default function Services() {
  return (
    <section id="services" className="grain bg-ivory-deep" aria-label="Our services">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>02 — Our Services</span>
          <span className="hidden sm:block">Ten Craft Areas</span>
        </Reveal>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="What we do"
            title={
              <>
                Expert Finishes
                <br />
                <span className="italic text-terracotta">for Every Space.</span>
              </>
            }
          />
          <Reveal delay={150} className="max-w-md lg:pb-2">
            <p className="text-[15px] leading-relaxed text-charcoal-mist">
              From the first coat to the final polish, we bring precision and
              care to every detail.
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 90} className="h-full">
              <article className="service-card kenburns group relative h-full min-h-[380px] overflow-hidden rounded-sm bg-charcoal">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
                {/* Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/35 to-charcoal/10 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-ivory/10 rounded-sm" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="font-serif-display text-sm italic tracking-wide text-sand">
                    {service.index}
                  </p>
                  <h3 className="font-serif-display mt-2 text-[1.65rem] font-medium leading-tight text-ivory">
                    {service.name}
                  </h3>
                  <div className="service-desc">
                    <p className="pt-2 text-sm leading-relaxed text-ivory/80">
                      {service.description}
                    </p>
                    <a
                      href={waLink(
                        `Hello Nikhil Paint! I would like to enquire about your ${service.name} service. Please share details and a quotation.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-ivory/40 px-5 py-2 text-[12px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-ivory hover:text-charcoal"
                      aria-label={`Enquire about ${service.name} on WhatsApp`}
                    >
                      <IconWhatsApp className="h-4 w-4" />
                      Enquire
                    </a>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 text-ivory/70 transition-transform duration-500 group-hover:rotate-45"
                >
                  <IconArrowUpRight className="h-5 w-5" />
                </span>
              </article>
            </Reveal>
          ))}

          {/* Final CTA tile */}
          <Reveal delay={180} className="h-full">
            <a
              href="#contact"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-sm bg-charcoal p-7 text-ivory transition-colors duration-500 hover:bg-walnut-deep"
            >
              <p className="eyebrow text-sand">Not sure where to start?</p>
              <div>
                <p className="font-serif-display text-[2rem] font-medium italic leading-snug lg:text-[2.2rem]">
                  Tell us about your space — we&apos;ll suggest the right finish.
                </p>
                <span className="mt-6 inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.2em] uppercase">
                  Get a Free Quote
                  <IconArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </div>
              <span
                aria-hidden="true"
                className="font-serif-display pointer-events-none absolute -bottom-10 -right-4 text-[10rem] leading-none text-ivory/5"
              >
                10
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
