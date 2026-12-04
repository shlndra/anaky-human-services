import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://anaky-human-services.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/drive-with-us`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];
}
