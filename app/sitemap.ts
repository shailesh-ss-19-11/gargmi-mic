import type { MetadataRoute } from "next";

// Required for `output: export` (static site) — pre-render at build time.
export const dynamic = "force-static";

const SITE_URL = "https://www.gargimic.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/stones`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
