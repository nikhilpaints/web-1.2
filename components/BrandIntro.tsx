import Image from "next/image";
import Reveal from "./Reveal";
import StatsCounter from "./StatsCounter";

export default function BrandIntro() {
  return (
    <section id="about" className="grain bg-ivory" aria-label="Brand introduction">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        {/* Section marker */}
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>01 — Brand Introduction</span>
          <span className="hidden sm:block">Alwar, Rajasthan</span>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* Text side */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-walnut">
                <span aria-hidden="true" className="h-px w-8 bg-walnut/40" />
                About Nikhil Paint
              </p>
              <h2 className="font-serif-display mt-5 text-balance font-medium leading-[1.1] text-charcoal text-4xl sm:text-5xl lg:text-[3.4rem]">
                More Than Paint.
                <br />
                <span className="italic text-terracotta">It&apos;s Craftsmanship.</span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.9] text-charcoal-mist sm:text-base">
                At Nikhil Paint, we believe every surface deserves a beautiful
                finish. From residential spaces to commercial projects, we
                combine quality products, skilled workmanship and personalised
                service to bring your vision to life. With over 100 completed
                projects in two years, we are building lasting relationships
                through trust, fair pricing and attention to detail.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 grid grid-cols-3 divide-x divide-charcoal/10 border-y border-charcoal/10 py-7">
                <StatsCounter value={100} suffix="+" label="Projects Completed" />
                <StatsCounter value={2} suffix="" label="Years of Craftsmanship" />
                <StatsCounter value={10} suffix="+" label="Service Offerings" />
              </div>
            </Reveal>
          </div>

          {/* Image side — premium surface finish detail */}
          <div className="order-1 lg:order-2">
            <Reveal delay={140} className="relative">
              <figure className="kenburns relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/craft-detail.jpg"
                  alt="Close-up of a premium wood polish finish being applied by hand, showing fine grain and sheen"
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover"
                />
              </figure>
              {/* Offset frame accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -right-3 -z-10 h-full w-full rounded-sm border border-sand sm:-right-5"
              />
              {/* Floating caption */}
              <figcaption className="absolute bottom-5 left-5 max-w-[240px] rounded-sm bg-charcoal/85 px-5 py-4 text-ivory backdrop-blur-sm">
                <p className="eyebrow text-sand">Finish in focus</p>
                <p className="font-serif-display mt-1.5 text-lg italic leading-snug">
                  Hand-rubbed polish, layer by layer.
                </p>
              </figcaption>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
