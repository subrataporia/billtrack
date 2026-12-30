import type { MetadataRoute } from "next";
import { siteConfig } from "./lib/site";

// Served at /sitemap.xml: add new public pages here
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: "2026-12-30T06:18:40+00:00", // update when the page content changes
      priority: 1,
    },
  ];
}
