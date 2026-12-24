# Nikhil Paint — Business Website

Premium, minimal, single-page website for **Nikhil Paint** (Alwar, Rajasthan) —
paint, polish and premium surface finishes.

Tagline: _"Every Surface. A Beautiful Finish."_

---

## 1. How to run it

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # first time only (downloads dependencies)
npm run dev        # development — open http://localhost:3000
```

For production (faster, what you would put online):

```bash
npm run build
npm start          # serves the site on http://localhost:3000
```

## 2. How the enquiry form works (important)

When a visitor fills the contact form and presses **"Request a Free Quote"**:

1. **Primary delivery — your WhatsApp.** The site opens a WhatsApp chat with
   **+91 93527 97395** containing every answer (name, phone, location, service,
   project type, requirements), ready to send. The visitor just presses *Send*.
2. **Photo handling.**
   - *On mobile:* the phone's native share sheet opens; the visitor taps
     WhatsApp there and the photo is **attached inside the chat** together with
     the enquiry text (this uses the browser Web-Share API).
   - *On desktop:* a wa.me link can only carry text (WhatsApp's own limit), so
     the visitor is politely reminded to attach the photo in the chat.
3. **Backup record.** At the same moment, a copy is saved on the website
   server, in case anything fails:
   - `data/enquiries.json` — one entry per enquiry (id, date, all fields)
   - `data/uploads/` — the uploaded photo files, linked by file name

No enquiry can get lost: even if the server backup fails, the WhatsApp
message has already been handed to the visitor.

### Every WhatsApp button on the site

All "Chat on WhatsApp" buttons open the same number with a friendly
pre-filled message, so enquiries always arrive in a readable form.

## 3. Where to change things

| What | Where |
| --- | --- |
| Phone / WhatsApp number, Instagram, stats (100+ projects, 2 years) | `lib/site.ts` — everything is in the `SITE` object |
| Services list, colour swatches, audiences, process steps | `lib/site.ts` |
| Enquiry form behaviour | `components/Contact.tsx` |
| Footer, privacy policy | `components/Footer.tsx`, `app/privacy/page.tsx` |
| SEO title + meta description | `app/layout.tsx` |

## 4. Honest-content notes (please read before launch)

- **Testimonials section is intentionally hidden.** No fake reviews are used
  anywhere. When you collect real customer reviews, add them in
  `components/Testimonials.tsx` and re-enable the section.
- **Photography.** The current images are high-quality stand-in photos used
  for the design. Replace them with your own project photos (or ones from
  your Instagram `@nikhilpaints_alwar`) in `public/images/` — keep the same
  file names and nothing else needs to change.
- **Product brands.** The products section lists categories only; add brand
  names you actually stock before advertising them.

## 5. Publishing online

The project is a standard Next.js app and deploys as-is to
[Vercel](https://vercel.com/new), Netlify or any Node.js host:

```bash
npm run build && npm start   # on the server
```

`robots.txt` and `sitemap.xml` are generated automatically (`app/robots.ts`,
`app/sitemap.ts`) — update the domain inside those two files once your final
domain name is decided.

## 6. Tech

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript.
Fonts: Cormorant Garamond (display serif) + Manrope (body), loaded via
Google Fonts with `next/font` for performance. All motion respects the
user's `prefers-reduced-motion` setting.
