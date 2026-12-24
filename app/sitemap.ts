import type { MetadataRoute } from "next";

const SITE_URL = "https://nikhilpaint.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2025-12-15");
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
