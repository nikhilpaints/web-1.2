import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PRODUCT_CATEGORIES, waLink } from "@/lib/site";
import { IconArrowUpRight, IconWhatsApp } from "./icons";

export default function Products() {
  return (
    <section id="products" className="grain bg-ivory" aria-label="Our products">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>03 — Our Products</span>
          <span className="hidden sm:block">Materials Matter</span>
        </Reveal>

        <SectionHeading
          index="04"
          eyebrow="Product catalogue"
          title={
            <>
              Quality Begins with
              <br />
              <span className="italic text-terracotta">the Right Materials.</span>
            </>
          }
          lead="Great finishes start with great products. We work with trusted paint and polish materials, and help you choose exactly what your space needs."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          {/* Editorial catalogue list */}
          <div>
            <ul className="border-t border-charcoal/10">
              {PRODUCT_CATEGORIES.map((cat, i) => (
                <Reveal key={cat.name} as="li" delay={i * 60}>
                  <div className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 border-b border-charcoal/10 py-6 transition-colors duration-300 hover:bg-ivory-deep/60 sm:grid-cols-[auto_auto_1fr] sm:gap-x-8">
                    <span className="font-serif-display text-sm italic text-terracotta">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif-display text-2xl font-medium text-charcoal transition-colors duration-300 group-hover:text-walnut sm:text-[1.7rem]">
                      {cat.name}
                    </h3>
                    <p className="col-span-2 max-w-xl text-sm leading-relaxed text-charcoal-mist sm:col-span-1 sm:justify-self-end sm:text-right">
                      {cat.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={200} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={waLink(
                  "Hello Nikhil Paint! I would like to request product details. Please share information about available paints, polishes and finishes."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-8 py-3.5 text-sm"
              >
                <IconWhatsApp className="h-4.5 w-4.5" />
                Request Product Details
              </a>
              <p className="text-[13px] leading-relaxed text-charcoal-mist">
                Available brands, shades and pack sizes are shared on enquiry —
                no online checkout, just honest advice and direct pricing.
              </p>
            </Reveal>
          </div>

          {/* Side imagery */}
          <div className="flex flex-col gap-6">
            <Reveal delay={120}>
              <figure className="kenburns relative aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src="/images/swatch-hands.jpg"
                  alt="Hands browsing a paint colour swatch fan deck during a material selection session"
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-sm bg-charcoal/85 px-4 py-3 text-ivory backdrop-blur-sm">
                  <p className="eyebrow text-sand">In-store guidance</p>
                  <p className="font-serif-display mt-1 text-base italic">Shades you can feel.</p>
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={200}>
              <figure className="kenburns relative aspect-[16/10] overflow-hidden rounded-sm">
                <Image
                  src="/images/woodgrain.jpg"
                  alt="Rich walnut wood grain texture showing the depth of a polished finish"
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-cover"
                />
              </figure>
            </Reveal>
            <Reveal delay={260}>
              <a
                href="#colour-studio"
                className="group flex items-center justify-between rounded-sm border border-charcoal/15 px-6 py-5 transition-colors duration-300 hover:border-walnut hover:bg-walnut hover:text-ivory"
              >
                <span className="font-serif-display text-lg italic">
                  Try shades in our Colour Studio
                </span>
                <IconArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
