import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://nikhilpaint.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nikhil Paint | Paint & Polish Products and Services in Alwar",
  description:
    "Discover Nikhil Paint in Alwar, Rajasthan. Offering interior and exterior painting, furniture polishing, PU polish, Duco paint, waterproofing and premium surface finishes. Over 100 completed projects. Contact us for a quotation.",
  keywords: [
    "paint and polish services in Alwar",
    "painting contractors in Alwar",
    "interior painting in Alwar",
    "exterior painting in Alwar",
    "furniture polishing in Alwar",
    "PU polish in Alwar",
    "Duco paint in Alwar",
    "waterproofing services in Alwar",
    "decorative wall finishes in Alwar",
    "paint products in Alwar",
    "Nikhil Paint Alwar",
    "melamine polish Alwar",
    "wall texture Alwar Rajasthan",
  ],
  authors: [{ name: "Nikhil Paint" }],
  creator: "Nikhil Paint",
  publisher: "Nikhil Paint",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Nikhil Paint",
    title: "Nikhil Paint | Paint & Polish Products and Services in Alwar",
    description:
      "Interior and exterior painting, furniture polishing, PU polish, Duco paint, waterproofing and premium surface finishes in Alwar, Rajasthan. Every Surface. A Beautiful Finish.",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 1067, alt: "Warm sunlit interior painted and finished by Nikhil Paint, Alwar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Paint | Paint & Polish in Alwar, Rajasthan",
    description:
      "Interior & exterior painting, furniture polishing, PU & Duco finishes, waterproofing. 100+ projects completed in Alwar, Rajasthan.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Painting & Surface Finishing",
};

export const viewport: Viewport = {
  themeColor: "#F7F4ED",
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  additionalType: "https://en.wikipedia.org/wiki/Painting_contractor",
  name: "Nikhil Paint",
  alternateName: "Nikhil Paints Alwar",
  slogan: "Every Surface. A Beautiful Finish.",
  description:
    "Nikhil Paint is a paint, polish and surface finishing business in Alwar, Rajasthan — offering interior and exterior painting, wood and furniture polishing, PU polish, Duco paint, melamine polish, wall textures and waterproofing for homes and businesses.",
  url: SITE_URL,
  telephone: "+91-93527-97395",
  image: `${SITE_URL}/images/hero.jpg`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Alwar",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 27.5525, longitude: 76.6348 },
  areaServed: { "@type": "City", name: "Alwar, Rajasthan" },
  sameAs: ["https://www.instagram.com/nikhilpaints_alwar/"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting & Polishing Services",
    itemListElement: [
      "Interior Painting",
      "Exterior Painting",
      "Wood & Furniture Polishing",
      "PU Polish",
      "Duco Paint",
      "Melamine Polish",
      "Wall Textures & Decorative Finishes",
      "Waterproofing",
      "Commercial Painting",
      "Luxury & Customised Finishes",
    ].map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Script
  src="https://www.googletagmanager.com/gtag/js?id=<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NDFPRCDW"></script> <script>   window.dataLayer = window.dataLayer || [];   function gtag(){dataLayer.push(arguments);}   gtag('js', new Date()); </script>"
  strategy="afterInteractive"
/>

<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NDFPRCDW"></script> <script>   window.dataLayer = window.dataLayer || [];   function gtag(){dataLayer.push(arguments);}   gtag('js', new Date()); </script>');
  `}
</Script>
      </body>
    </html>
  );
}
