import Link from "next/link";
import { NAV_LINKS, SERVICES, SITE, waLink } from "@/lib/site";
import { IconInstagram, IconPhone, IconPin, IconWhatsApp } from "./icons";

export default function Footer() {
  return (
    <footer className="grain bg-charcoal text-ivory" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-20 sm:px-8 lg:px-10 lg:pb-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="flex flex-col leading-none" aria-label="Nikhil Paint — back to top">
              <span className="font-serif-display text-[1.7rem] font-semibold tracking-[0.22em] text-ivory">
                NIKHIL
              </span>
              <span className="font-serif-display -mt-0.5 text-[0.85rem] font-medium tracking-[0.52em] text-terracotta">
                PAINT
              </span>
            </a>
            <p className="font-serif-display mt-5 text-xl italic text-sand">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-[1.8] text-ivory/65">
              Nikhil Paint is a paint, polish and surface finishing studio in
              Alwar, Rajasthan — serving homes and businesses with interior and
              exterior painting, wood polishing, premium finishes and
              waterproofing for over two years.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
              >
                <IconWhatsApp className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
              >
                <IconInstagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="eyebrow text-sand">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ivory/70 transition-colors duration-300 hover:text-sand"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-ivory/70 transition-colors duration-300 hover:text-sand"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services list">
            <h3 className="eyebrow text-sand">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-sm text-ivory/70 transition-colors duration-300 hover:text-sand"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="eyebrow text-sand">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/70">
              <li>
                <a href={SITE.phoneHref} className="flex items-start gap-3 transition-colors hover:text-sand">
                  <IconPhone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sand/80" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-sand"
                >
                  <IconWhatsApp className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sand/80" />
                  WhatsApp — {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-sand"
                >
                  <IconInstagram className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sand/80" />
                  {SITE.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sand/80" />
                <address className="not-italic">
                  Alwar, Rajasthan, India
                  <span className="mt-1 block text-xs text-ivory/45">
                    Painting & polishing contractor serving Alwar and nearby areas
                  </span>
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-7 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Nikhil Paint. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            Paint • Polish • Premium Finishes — Alwar, Rajasthan
          </p>
          <Link href="/privacy" className="transition-colors hover:text-sand">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
