import type { MetadataRoute } from "next";
import { ALL_MCU_WORKS, SITE_META } from "@/data/mcu-index";
import { MCU_CHARACTERS } from "@/data/characters";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_META.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${base}/linha-do-tempo-mcu`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/proximos-lancamentos`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/personagens`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/sobre`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/politica-de-privacidade`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/termos-de-uso`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const workRoutes: MetadataRoute.Sitemap = ALL_MCU_WORKS.map((w) => ({
    url: `${base}/obras/${w.slug}`,
    lastModified: now,
    changeFrequency: w.phase >= 6 ? "daily" : "monthly",
    priority: w.phase >= 6 ? 0.9 : 0.8,
  }));

  const characterRoutes: MetadataRoute.Sitemap = MCU_CHARACTERS.map((c) => ({
    url: `${base}/personagens/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.78,
  }));

  return [...staticRoutes, ...workRoutes, ...characterRoutes];
}
