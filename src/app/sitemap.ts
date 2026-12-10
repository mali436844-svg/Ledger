import type { MetadataRoute } from "next";
import { CORE_TOOLS, SITE_CONFIG } from "@/lib/site-config";
import { STATE_LLC_DATA } from "@/lib/data/llc-states";
import { SIDE_HUSTLE_NICHES } from "@/lib/data/side-hustles";
import { EDITORIAL_GUIDES } from "@/lib/data/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date("2026-12-07T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/llc-costs`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/side-hustles`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/editorial-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = CORE_TOOLS.map((t) => ({
    url: `${base}${t.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const stateRoutes: MetadataRoute.Sitemap = STATE_LLC_DATA.map((s) => ({
    url: `${base}/llc-costs/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const hustleRoutes: MetadataRoute.Sitemap = SIDE_HUSTLE_NICHES.map((h) => ({
    url: `${base}/side-hustles/${h.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = EDITORIAL_GUIDES.map((g) => ({
    url: `${base}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...toolRoutes,
    ...stateRoutes,
    ...hustleRoutes,
    ...guideRoutes,
  ];
}
