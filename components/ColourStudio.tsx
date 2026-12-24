"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { COLOUR_FAMILIES, FINISHES, waLink } from "@/lib/site";

/** Lighten / darken a hex colour by mixing with white (amt > 0) or black (amt < 0). */
function shade(hex: string, amt: number): string {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const target = amt >= 0 ? 255 : 0;
  const mix = (c: number) => Math.round(c + (target - c) * Math.abs(amt));
  const to = (v: number) => v.toString(16).padStart(2, "0");
  return `#${to(mix(r))}${to(mix(g))}${to(mix(b))}`;
}

const FINISH_CLASS: Record<(typeof FINISHES)[number], string> = {
  Matte: "finish-matte",
  Satin: "finish-satin",
  Glossy: "finish-glossy",
  Textured: "finish-textured",
};

export default function ColourStudio() {
  const [familyIdx, setFamilyIdx] = useState(0);
  const [colour, setColour] = useState(COLOUR_FAMILIES[0].swatches[2]); // Sand Dune
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>("Matte");

  const wall = colour.hex;
  const niche = shade(wall, -0.12);
  const nicheInner = shade(wall, -0.2);
  const skirting = shade(wall, -0.28);
  const trim = shade(wall, 0.35);

  return (
    <section id="colour-studio" className="grain bg-ivory-deep" aria-label="Colour and finish studio">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <Reveal className="mb-10 flex items-center justify-between text-[11px] tracking-[0.3em] text-charcoal-mist uppercase">
          <span>04 — Colour & Finish Studio</span>
          <span className="hidden sm:block">Explore Shades</span>
        </Reveal>

        <SectionHeading
          index="05"
          eyebrow="Interactive studio"
          title={
            <>
              Find Your <span className="italic text-terracotta">Perfect Finish.</span>
            </>
          }
          lead="Tap a swatch to paint the demonstration wall, then switch finishes to see how matte, satin, glossy and textured surfaces change the same colour."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Demonstration wall */}
          <Reveal>
            <div className="overflow-hidden rounded-sm border border-charcoal/10 bg-ivory shadow-[0_24px_60px_-30px_rgba(37,40,36,0.25)]">
              <div
                className="relative aspect-[16/11] transition-colors duration-700 ease-out"
                style={{ backgroundColor: wall }}
                role="img"
                aria-label={`Demonstration interior wall painted in ${colour.name}, ${finish} finish`}
              >
                {/* Finish overlay */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${FINISH_CLASS[finish]}`}
                />
                {/* Soft daylight from window side */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(115deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.05) 38%, rgba(37,40,36,0.10) 100%)",
                  }}
                />

                {/* Arch niche */}
                <div
                  aria-hidden="true"
                  className="absolute left-[9%] top-[14%] hidden h-[62%] w-[19%] rounded-t-full transition-colors duration-700 sm:block"
                  style={{ backgroundColor: niche }}
                >
                  <div
                    className="absolute inset-x-[12%] bottom-[10%] top-[16%] rounded-t-full transition-colors duration-700"
                    style={{ backgroundColor: nicheInner }}
                  />
                  {/* Console inside niche */}
                  <div className="absolute bottom-[9%] left-1/2 h-[3px] w-[70%] -translate-x-1/2 rounded-full" style={{ backgroundColor: shade(wall, -0.4) }} />
                  <div className="absolute bottom-[11%] left-1/2 h-[14%] w-[7%] -translate-x-1/2 rounded-t-full" style={{ backgroundColor: "#79513b" }} />
                </div>

                {/* Framed art on wall */}
                <div
                  aria-hidden="true"
                  className="absolute right-[16%] top-[16%] flex h-[24%] w-[15%] items-center justify-center transition-colors duration-700"
                  style={{ backgroundColor: trim }}
                >
                  <div className="h-full w-full border-[3px]" style={{ borderColor: shade(wall, -0.35), backgroundColor: "#f3ede2" }}>
                    <svg viewBox="0 0 60 80" className="h-full w-full" aria-hidden="true">
                      <path d="M30 58 C14 44 18 22 30 16 C42 22 46 44 30 58Z" fill="#a76b50" opacity="0.75" />
                      <path d="M30 58 L30 70" stroke="#79513b" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                </div>

                {/* Sideboard */}
                <div aria-hidden="true" className="absolute bottom-[24%] right-[6%] flex w-[42%] items-end gap-[6%]">
                  <div className="relative h-[13vw] max-h-[150px] w-full rounded-t-sm bg-[#5e3f2e] sm:h-[11vw]">
                    <div className="absolute left-[7%] top-[16%] h-[28%] w-[40%] rounded-[3px] border border-[#f7f4ed]/25" />
                    <div className="absolute right-[7%] top-[16%] h-[28%] w-[40%] rounded-[3px] border border-[#f7f4ed]/25" />
                    <div className="absolute inset-x-[7%] bottom-[18%] h-px bg-[#f7f4ed]/20" />
                    {/* Legs */}
                    <div className="absolute -bottom-[18%] left-[6%] h-[18%] w-[3%] bg-[#3f2a1e]" />
                    <div className="absolute -bottom-[18%] right-[6%] h-[18%] w-[3%] bg-[#3f2a1e]" />
                    {/* Vase on top */}
                    <div className="absolute -top-[34%] left-[18%] h-[34%] w-[9%] rounded-t-full bg-[#a76b50]" />
                    <div className="absolute -top-[52%] left-[19%] h-[30%] w-[2%] rotate-6 bg-[#3b3e39]" />
                    <div className="absolute -top-[46%] left-[23%] h-[24%] w-[2%] -rotate-12 bg-[#3b3e39]" />
                  </div>
                </div>

                {/* Skirting + floor */}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-[16%] h-[3.5%] transition-colors duration-700" style={{ backgroundColor: skirting }} />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[16%] bg-[#8a6844]"
                  style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(37,40,36,0.10) 0 2px, transparent 2px 90px), linear-gradient(180deg, #96744c 0%, #86643f 100%)" }}
                />

                {/* Colour chip */}
                <div className="absolute left-4 top-4 rounded-sm bg-charcoal/85 px-4 py-3 text-ivory backdrop-blur-sm sm:left-6 sm:top-6">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-sand">{colour.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-ivory/80">{colour.hex.toUpperCase()} · {finish}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-charcoal-mist">
              Note: digital colour previews are indicative only. Actual finishes
              can look different under your lighting — we recommend a physical
              swatch or sample patch before finalising.
            </p>
          </Reveal>

          {/* Controls */}
          <Reveal delay={140} className="flex flex-col">
            <div>
              <p className="eyebrow text-walnut">Colour families</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {COLOUR_FAMILIES.map((fam, i) => (
                  <button
                    key={fam.family}
                    type="button"
                    onClick={() => setFamilyIdx(i)}
                    aria-pressed={familyIdx === i}
                    className={`rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.08em] transition-colors duration-300 ${
                      familyIdx === i
                        ? "bg-charcoal text-ivory"
                        : "border border-charcoal/20 text-charcoal/75 hover:border-charcoal/50"
                    }`}
                  >
                    {fam.family}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7" role="group" aria-label="Colour swatches">
              <p className="eyebrow text-walnut">Swatches — {COLOUR_FAMILIES[familyIdx].family}</p>
              <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-5">
                {COLOUR_FAMILIES[familyIdx].swatches.map((sw) => (
                  <button
                    key={sw.hex}
                    type="button"
                    title={`${sw.name} · ${sw.hex}`}
                    aria-label={`Preview ${sw.name}`}
                    aria-pressed={colour.hex === sw.hex}
                    data-selected={colour.hex === sw.hex}
                    onClick={() => setColour(sw)}
                    className="swatch-chip aspect-square w-full rounded-full border border-charcoal/10"
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-charcoal-mist">
                Selected: <span className="font-semibold text-charcoal">{colour.name}</span>
                <span className="ml-2 font-mono text-xs text-charcoal/60">{colour.hex.toUpperCase()}</span>
              </p>
            </div>

            <div className="mt-7">
              <p className="eyebrow text-walnut">Finish</p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    aria-pressed={finish === f}
                    className={`rounded-sm border px-2 py-3 text-[12px] font-semibold tracking-[0.06em] transition-colors duration-300 ${
                      finish === f
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-charcoal/20 text-charcoal/75 hover:border-charcoal/50"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-9">
              <a
                href={waLink(
                  `Hello Nikhil Paint! I like the shade ${colour.name} (${colour.hex.toUpperCase()}) in a ${finish.toLowerCase()} finish for my ${finish === "Textured" ? "wall" : "space"}. I would like to discuss my colour preferences.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-walnut w-full px-8 py-3.5 text-sm"
              >
                Discuss Your Colour Preferences
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
