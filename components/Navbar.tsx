"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, SITE, waLink } from "@/lib/site";
import { IconClose, IconMenu, IconWhatsApp } from "./icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/95 shadow-[0_1px_0_0_rgba(37,40,36,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Wordmark */}
        <a
          href="#home"
          className={`group flex flex-col leading-none transition-colors duration-500 ${
            solid ? "text-charcoal" : "text-ivory"
          }`}
          aria-label="Nikhil Paint — back to top"
        >
          <span className="font-serif-display text-[1.35rem] font-semibold tracking-[0.22em]">
            NIKHIL
          </span>
          <span className={`font-serif-display -mt-0.5 text-[0.72rem] font-medium tracking-[0.52em] transition-colors duration-500 ${solid ? "text-terracotta" : "text-sand"}`}>
            PAINT
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-500 ${
                  solid ? "text-charcoal/80 hover:text-terracotta" : "text-ivory/90 hover:text-ivory"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-px w-0 bg-terracotta transition-all duration-300 group-hover:w-full"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`btn hidden px-6 py-2.5 text-[13px] tracking-[0.08em] lg:inline-flex ${
              solid ? "btn-primary" : "btn-outline-dark"
            }`}
          >
            Get a Free Quote
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500 lg:hidden ${
              solid ? "border-charcoal/20 text-charcoal" : "border-ivory/40 text-ivory"
            }`}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden bg-ivory transition-[max-height,opacity] duration-500 ease-out lg:hidden ${
          open ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-serif-display flex items-baseline justify-between border-b border-charcoal/10 py-3.5 text-2xl font-medium text-charcoal"
              >
                {link.label}
                <span className="text-[11px] tracking-[0.3em] text-terracotta">→</span>
              </a>
            </li>
          ))}
          <li className="mt-5 flex flex-col gap-3">
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full px-6 py-3 text-sm">
              Get a Free Quote
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-charcoal w-full px-6 py-3 text-sm"
            >
              <IconWhatsApp className="h-4.5 w-4.5 text-[#1f8a4c]" />
              Chat on WhatsApp
            </a>
            <p className="mt-1 text-center text-xs tracking-[0.18em] text-charcoal-mist uppercase">
              {SITE.location}
            </p>
          </li>
        </ul>
      </div>
    </header>
  );
}
