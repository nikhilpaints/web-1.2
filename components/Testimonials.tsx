import { SITE } from "@/lib/site";

/**
 * Testimonials — INTENTIONALLY HIDDEN.
 *
 * Per the site policy, no fabricated reviews or identities are shown.
 * This section stays hidden until genuine customer reviews are collected.
 *
 * To enable it later:
 *   1. Set HAS_REVIEWS to true.
 *   2. Add real reviews to REVIEWS below (name, locality, project type, quote).
 *   3. The minimal carousel renders automatically.
 */
const HAS_REVIEWS = false;

type Review = { name: string; locality: string; project: string; quote: string };

const REVIEWS: Review[] = [];

export default function Testimonials() {
  if (!HAS_REVIEWS || REVIEWS.length === 0) {
    // Renders nothing — section reserved for authentic reviews only.
    // Share your Google/WhatsApp reviews with the team to activate this block.
    return null;
  }

  return (
    <section id="testimonials" className="grain bg-ivory-deep" aria-label="Customer testimonials">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
        <p className="eyebrow flex items-center gap-3 text-walnut">
          <span aria-hidden="true" className="h-px w-8 bg-walnut/40" />
          Customer voices
        </p>
        <h2 className="font-serif-display mt-5 text-4xl font-medium text-charcoal sm:text-5xl">
          Relationships Built on <span className="italic text-terracotta">Trust.</span>
        </h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={`${r.name}-${r.project}`} className="rounded-sm border border-charcoal/10 bg-ivory p-7">
              <blockquote className="font-serif-display text-xl italic leading-relaxed text-charcoal">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-charcoal-mist">
                <span className="font-semibold text-charcoal">{r.name}</span>
                {` · ${r.locality} · ${r.project}`}
              </figcaption>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-charcoal-mist">
          Reviews collected from genuine Nikhil Paint customers · {SITE.location}
        </p>
      </div>
    </section>
  );
}
