import type { MetadataRoute } from "next";
import { SECTORS, SERVICE_PILLARS, SITE_URL } from "@/lib/constants";
import { getAllInsights } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
    lastModified: Date = now
  ) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...SERVICE_PILLARS.map((p) => page(`/services/${p.slug}`, 0.9)),
    ...SECTORS.map((s) => page(`/sectors/${s.slug}`, 0.8)),
    page("/expert-network", 0.8),
    page("/insights", 0.8, "weekly"),
    ...getAllInsights().map((i) => page(`/insights/${i.slug}`, 0.6, "monthly", new Date(i.date))),
    page("/about", 0.7),
    page("/contact", 0.7),
  ];
}
