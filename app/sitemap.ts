import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url:
        "https://studio.nebari.com.au",

      changeFrequency:
        "monthly",

      priority: 1,
    },
  ];
}
