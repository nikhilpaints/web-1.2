/* Minimal hand-drawn line icons — consistent 1.5px stroke, 24px viewBox. */

type IconProps = { className?: string; strokeWidth?: number };

const base = (className?: string) => className ?? "h-5 w-5";

export const IconArrowRight = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

export const IconArrowUpRight = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export const IconPin = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const IconPhone = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M5 4h4l1.5 4.5-2.2 1.6a12.5 12.5 0 0 0 5.6 5.6l1.6-2.2L20 15v4a1.5 1.5 0 0 1-1.6 1.5C10.7 19.9 4.1 13.3 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
  </svg>
);

export const IconMenu = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" className={base(className)} aria-hidden="true">
    <path d="M4 7.5h16M4 12h16M4 16.5h16" />
  </svg>
);

export const IconClose = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" className={base(className)} aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconChevronLeft = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M14.5 5.5 8 12l6.5 6.5" />
  </svg>
);

export const IconChevronRight = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M9.5 5.5 16 12l-6.5 6.5" />
  </svg>
);

export const IconExpand = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
  </svg>
);

export const IconCheck = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M5 12.5 10 17.5 19 7" />
  </svg>
);

export const IconUpload = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M12 16V4m0 0 4.5 4.5M12 4 7.5 8.5M4 16.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2.5" />
  </svg>
);

export const IconWhatsApp = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={base(className)} aria-hidden="true">
    <path d="M12.04 2C6.62 2 2.24 6.38 2.24 11.8c0 1.74.46 3.45 1.32 4.95L2 22l5.4-1.42a9.9 9.9 0 0 0 4.64 1.19h.01c5.42 0 9.8-4.38 9.8-9.8S17.46 2 12.04 2Zm0 17.94a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.07.8.82-3-.19-.3a8.14 8.14 0 0 1-1.25-4.33c0-4.5 3.66-8.16 8.16-8.16 2.18 0 4.23.85 5.77 2.4a8.1 8.1 0 0 1 2.39 5.77c0 4.5-3.66 8.15-8.21 8.15Zm4.5-6.1c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.19-.53.06-.25-.13-1.05-.39-2-1.23a7.48 7.48 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.12.25-.3.37-.45.12-.15.16-.25.25-.42.08-.16.04-.31-.03-.43-.06-.13-.56-1.35-.76-1.85-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.42.06-.64.3-.22.25-.84.83-.84 2.01 0 1.19.86 2.33.98 2.5.12.15 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.19 1.1.16 1.52.1.46-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.46-.28Z" />
  </svg>
);

export const IconInstagram = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

/* --- Audience icons --- */
export const IconHome = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 11.5 12 4l8 7.5M6 10v10h12V10M10 20v-5.5h4V20" />
  </svg>
);

export const IconDesigner = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 20c0-4 2-6.5 6-8l8.5-8.5a1.8 1.8 0 0 1 2.5 2.5L12.5 14.5c-1.5 4-4 6-8.5 5.5Z" />
    <path d="M13.5 6.5 17.5 10.5" />
  </svg>
);

export const IconArchitect = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M3.5 20.5 14 10l-2.5-2.5L4 15v5.5ZM14 10l3.5 3.5M12.5 6l1.5 1.5M4 15l3 3" />
    <path d="M14.5 4.5 19.5 9.5M17 3l4 4-2 2-4-4 2-2Z" />
  </svg>
);

export const IconBuilders = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 21V9l8-5 8 5v12" />
    <path d="M4 21h16M9.5 21v-6h5v6" />
    <path d="M12 4v5" />
  </svg>
);

export const IconHotel = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 20v-6.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2V20M4 17.5h16" />
    <path d="M6 11.5V6a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 6v5.5M8 8h3M8 10.5h8" />
  </svg>
);

export const IconOffice = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
    <path d="M9.5 7h2M12.5 7h2M9.5 10.5h2M12.5 10.5h2M9.5 14h2M12.5 14h2M10.5 21v-3.5h3V21" />
  </svg>
);

export const IconFurniture = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M5.5 11V7.5A2.5 2.5 0 0 1 8 5h8a2.5 2.5 0 0 1 2.5 2.5V11" />
    <path d="M4 15.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2V19h-2v-2H6v2H4v-3.5ZM6 11.5h12" />
  </svg>
);

/* --- Why-us icons --- */
export const IconPrice = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 4h7l9 9-7 7-9-9V4Z" />
    <circle cx="8.5" cy="8.5" r="1.5" />
  </svg>
);

export const IconPremium = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M12 3.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 14.2l-4.2 2.3.8-4.7-3.4-3.3 4.7-.7L12 3.5Z" />
    <path d="M7 20.5h10" />
  </svg>
);

export const IconCare = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M12 20.5s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6.2-8 11-8 11Z" />
  </svg>
);

export const IconCraft = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M4 20.5 14.5 10M4 20.5l.5-4L15 6l3 3L7.5 19.5l-3.5 1Z" />
    <path d="M15 6l2-2a1.4 1.4 0 0 1 2 0l1 1a1.4 1.4 0 0 1 0 2l-2 2" />
  </svg>
);

export const IconDetail = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 21 21" />
    <path d="M10.5 7.5v6M7.5 10.5h6" />
  </svg>
);

export const IconProjects = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <circle cx="12" cy="9" r="5.5" />
    <path d="M12 6.8l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3.9-1.8Z" />
    <path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
  </svg>
);

export const IconUnderOneRoof = ({ className, strokeWidth = 1.5 }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={base(className)} aria-hidden="true">
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M6 9.5V20h12V9.5" />
    <path d="M9.5 20v-5h5v5" />
  </svg>
);

export const WHY_ICONS = [IconPrice, IconPremium, IconCare, IconCraft, IconDetail, IconProjects, IconUnderOneRoof];
export const AUDIENCE_ICONS = [IconHome, IconDesigner, IconArchitect, IconBuilders, IconHotel, IconOffice, IconFurniture];
