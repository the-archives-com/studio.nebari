import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap:
      "https://studio.nebari.com.au/sitemap.xml",

    host:
      "https://studio.nebari.com.au",
  };
}
