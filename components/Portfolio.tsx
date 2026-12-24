"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SITE } from "@/lib/site";
import { IconChevronLeft, IconChevronRight, IconClose, IconExpand } from "./icons";

type Category =
  | "Residential"
  | "Commercial"
  | "Interior Painting"
  | "Exterior Painting"
  | "Wood & Furniture"
  | "Decorative Finishes";

type Project = {
  src: string;
  alt: string;
  title: string;
  categories: Category[];
  tall?: boolean;
};

const FILTERS: ("All Projects" | Category)[] = [
  "All Projects",
  "Residential",
  "Commercial",
  "Interior Painting",
  "Exterior Painting",
  "Wood & Furniture",
  "Decorative Finishes",
];

const PROJECTS: Project[] = [
  { src: "/images/p-01.jpg", alt: "Ivory living room with soft drapes and marble wall art after a full interior repaint", title: "Ivory Living Room", categories: ["Residential", "Interior Painting"] },
  { src: "/images/p-02.jpg", alt: "Warm family living room with wooden furniture and soft pastel walls", title: "Warm Family Living", categories: ["Residential", "Interior Painting"] },
  { src: "/images/p-03.jpg", alt: "Sage green living room niche with arched shelving and decorative wall finish", title: "Sage Niche Accent", categories: ["Residential", "Decorative Finishes"] },
  { src: "/images/p-04.jpg", alt: "Bedroom with marble-finish headboard wall in bronze and gold tones", title: "Bronze Texture Bedroom", categories: ["Residential", "Interior Painting"] },
  { src: "/images/p-05.jpg", alt: "Olive green modern house facade with fresh exterior paint", title: "Olive Facade", categories: ["Residential", "Exterior Painting"] },
  { src: "/images/p-06.jpg", alt: "Classic white villa exterior repainted in warm white", title: "Colonial Villa", categories: ["Residential", "Exterior Painting"] },
  { src: "/images/p-07.jpg", alt: "Kitchen with Duco painted island and cabinetry in warm neutral tone", title: "Island Kitchen Duco", categories: ["Residential", "Wood & Furniture"] },
  { src: "/images/p-08.jpg", alt: "Lounge with deep navy wall panelling and walnut sideboard", title: "Navy Panel Lounge", categories: ["Residential", "Decorative Finishes"] },
  { src: "/images/p-09.jpg", alt: "Corridor with sculpted three-dimensional wall texture panels", title: "3D Texture Corridor", categories: ["Commercial", "Decorative Finishes"] },
  { src: "/images/p-10.jpg", alt: "Boutique library lounge with dark walls, wood panelling and warm lighting", title: "Boutique Library Lounge", categories: ["Commercial", "Wood & Furniture"] },
  { src: "/images/p-11.jpg", alt: "Heritage style living room with melamine polished wooden furniture", title: "Heritage Living Room", categories: ["Residential", "Wood & Furniture"] },
  { src: "/images/p-12.jpg", alt: "Panelled study in walnut with wooden library wall during finishing work", title: "Panelled Study", categories: ["Commercial", "Wood & Furniture"] },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Projects");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = PROJECTS.filter(
    (p) => filter === "All Projects" || p.categories.includes(filter)
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      setLightbox((cur) => {
        if (cur === null) return cur;
        return (cur + dir + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  // Keyboard controls for lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  const openLightboxFromGrid = (globalIdx: number) => {
    const proj = PROJECTS[globalIdx];
    const idxInView = visible.findIndex((v) => v.src === proj.src);
    setLightbox(idxInView);
  };

  return (
    <section id="projects" className="grain bg-ivory" aria-label="Project portfolio">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>05 — Project Portfolio</span>
          <span className="hidden sm:block">Selected Work</span>
        </Reveal>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="06"
            eyebrow="Our work"
            title={
              <>
                Spaces We&apos;ve
                <br />
                <span className="italic text-terracotta">Transformed.</span>
              </>
            }
          />
          <Reveal delay={150} className="max-w-md lg:pb-2">
            <p className="text-[15px] leading-relaxed text-charcoal-mist">
              Every project tells a story of colour, craftsmanship and
              attention to detail.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setLightbox(null);
                }}
                aria-pressed={filter === f}
                className={`rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.08em] transition-colors duration-300 ${
                  filter === f
                    ? "bg-charcoal text-ivory"
                    : "border border-charcoal/20 text-charcoal/75 hover:border-charcoal/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Masonry gallery */}
        <div className="masonry mt-10 columns-1 sm:columns-2 lg:columns-3">
          {visible.map((p, idx) => {
            const globalIdx = PROJECTS.findIndex((x) => x.src === p.src);
            return (
              <Reveal key={p.src} delay={(idx % 3) * 80}>
                <figure className="group relative overflow-hidden rounded-sm">
                  <button
                    type="button"
                    onClick={() => openLightboxFromGrid(globalIdx)}
                    className="kenburns relative block w-full cursor-zoom-in"
                    aria-label={`Open project photo: ${p.title}`}
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={1200}
                      height={Math.round(1200 * (idx % 3 === 1 ? 1.15 : 0.78))}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className="h-auto w-full object-cover"
                    />
                    {/* Caption overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <figcaption className="text-left">
                        <p className="font-serif-display text-xl font-medium text-ivory">{p.title}</p>
                        <p className="mt-1 text-[11px] tracking-[0.18em] text-sand uppercase">
                          {p.categories.join(" · ")}
                        </p>
                      </figcaption>
                    </div>
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-charcoal opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <IconExpand className="h-4 w-4" />
                    </span>
                  </button>
                </figure>
              </Reveal>
            );
          })}
        </div>

        {/* Before / After */}
        <BeforeAfter />

        <Reveal delay={150} className="mt-12 text-center">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-charcoal px-8 py-3.5 text-sm"
          >
            View More on Instagram
          </a>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightbox !== null && visible[lightbox] && (
        <div
          className="lightbox-in fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Project photo: ${visible[lightbox].title}`}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
          >
            <IconClose className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-charcoal sm:left-6"
          >
            <IconChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-charcoal sm:right-6"
          >
            <IconChevronRight className="h-5 w-5" />
          </button>

          <figure
            className="relative mx-14 max-h-[82vh] max-w-5xl sm:mx-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={visible[lightbox].src}
              src={visible[lightbox].src}
              alt={visible[lightbox].alt}
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="lightbox-in max-h-[76vh] w-auto max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-serif-display text-xl text-ivory">{visible[lightbox].title}</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] text-sand uppercase">
                {visible[lightbox].categories.join(" · ")} — {lightbox + 1} / {visible.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

/* ---------------- Before / After slider ---------------- */

function BeforeAfter() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);

  const setFromClientX = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  };

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (dragging.current) setFromClientX(e.clientX);
    };
    const up = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <Reveal className="mt-20">
      <div className="grid items-center gap-8 rounded-sm border border-charcoal/10 bg-ivory-deep/70 p-6 sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div
          ref={wrapRef}
          className="relative aspect-[16/10] cursor-ew-resize select-none overflow-hidden rounded-sm"
          onPointerDown={(e) => {
            dragging.current = true;
            setFromClientX(e.clientX);
          }}
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
          }}
        >
          {/* AFTER (base) */}
          <Image
            src="/images/texture.jpg"
            alt="After — wall finished with a warm decorative plaster texture and elegant TV panelling"
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
            draggable={false}
          />
          {/* BEFORE (clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${pos}%` }}
            aria-hidden="true"
          >
            <div className="absolute inset-0" style={{ width: `${10000 / pos}%` }}>
              <Image
                src="/images/texture.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
                style={{
                  filter: "grayscale(0.95) brightness(0.72) contrast(0.92)",
                }}
                draggable={false}
              />
              <div className="absolute inset-0 bg-[#b9b2a4]/30" />
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/80 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-ivory uppercase">
              Before
            </span>
          </div>
          <span className="absolute bottom-3 right-3 rounded-full bg-terracotta/90 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-ivory uppercase">
            After
          </span>

          {/* Handle */}
          <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
            <div className="absolute inset-y-0 -left-px w-0.5 bg-ivory shadow-[0_0_12px_rgba(0,0,0,0.35)]" />
            <div className="ba-handle absolute top-1/2 left-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ivory bg-charcoal/70 text-ivory backdrop-blur-sm">
              <IconChevronLeft className="h-3.5 w-3.5" />
              <IconChevronRight className="h-3.5 w-3.5 -ml-1.5" />
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow flex items-center gap-3 text-walnut">
            <span aria-hidden="true" className="h-px w-8 bg-walnut/40" />
            Before &amp; After
          </p>
          <h3 className="font-serif-display mt-4 text-3xl font-medium leading-snug text-charcoal sm:text-4xl">
            Genuine transformations, <span className="italic text-terracotta">side by side.</span>
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal-mist">
            Drag the handle to compare a surface before and after our work. We
            feature real before-and-after photographs of Nikhil Paint projects
            here as they are documented — this demo pair is illustrative.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
