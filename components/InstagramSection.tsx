import Image from "next/image";
import Reveal from "./Reveal";
import { SITE } from "@/lib/site";
import { IconInstagram } from "./icons";

const GRID = [
  { src: "/images/ig-01.jpg", alt: "Selecting shades from a paint colour fan deck during a client consultation" },
  { src: "/images/ig-02.jpg", alt: "Close-up of a rich walnut wood grain after polishing" },
  { src: "/images/ig-03.jpg", alt: "Plaster and material sample panels arranged against a wall" },
  { src: "/images/ig-04.jpg", alt: "Living room feature wall with rustic decorative texture finish" },
  { src: "/images/ig-05.jpg", alt: "Living area with polished wooden media unit and tan leather seating" },
  { src: "/images/ig-06.jpg", alt: "Solid wooden table top with a smooth melamine polish finish" },
];

export default function InstagramSection() {
  return (
    <section id="instagram" className="grain bg-ivory-deep" aria-label="Instagram">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <Reveal className="flex flex-col gap-6 text-center">
          <p className="eyebrow flex items-center justify-center gap-3 text-walnut">
            <span aria-hidden="true" className="h-px w-8 bg-walnut/40" />
            Follow the finishes
            <span aria-hidden="true" className="h-px w-8 bg-walnut/40" />
          </p>
          <h2 className="font-serif-display mx-auto max-w-3xl text-balance text-4xl font-medium leading-[1.1] text-charcoal sm:text-5xl">
            A Little Inspiration for
            <span className="italic text-terracotta"> Your Next Project.</span>
          </h2>
          <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-charcoal-mist">
            Fresh work, close-ups of finishes and colour ideas — posted as they
            happen on our official Instagram, {SITE.instagramHandle}.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {GRID.map((img, i) => (
            <Reveal key={img.src} delay={(i % 6) * 70}>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kenburns group relative block aspect-square overflow-hidden rounded-sm"
                aria-label={`View on Instagram: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <IconInstagram className="h-6 w-6 text-ivory" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="mt-10 text-center">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-charcoal px-8 py-3.5 text-sm"
          >
            <IconInstagram className="h-4.5 w-4.5" />
            Follow Us on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
