"use client";

import { useEffect, useState } from "react";
import { SITE, waLink } from "@/lib/site";
import { IconWhatsApp } from "./icons";

/**
 * Floating WhatsApp button (desktop + mobile) and a sticky bottom
 * enquiry bar for mobile devices.
 */
export default function FloatingActions() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp button */}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nikhil Paint on WhatsApp"
        className="wa-pulse fixed bottom-[76px] right-4 z-[60] flex h-13 w-13 items-center justify-center rounded-full bg-[#25d366] text-ivory shadow-[0_10px_26px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 hover:scale-105 md:bottom-6 md:right-6 md:h-14 md:w-14"
      >
        <IconWhatsApp className="h-6.5 w-6.5 md:h-7 md:w-7" />
      </a>

      {/* Sticky mobile enquiry bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-[55] grid grid-cols-2 gap-2.5 border-t border-charcoal/10 bg-ivory/95 p-3 backdrop-blur-md transition-transform duration-500 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a href="#contact" className="btn btn-primary w-full px-4 py-3 text-[13px]">
          Get a Free Quote
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-charcoal w-full px-4 py-3 text-[13px]"
        >
          <IconWhatsApp className="h-4.5 w-4.5 text-[#1f8a4c]" />
          WhatsApp
        </a>
        <span className="sr-only">{SITE.location}</span>
      </div>
    </>
  );
}
