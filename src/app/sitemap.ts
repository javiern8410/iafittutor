import { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aifittutor.com";
const locales = ["en", "es"] as const;

const routes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "", changeFrequency: "yearly", priority: 1 },
  { path: "/wizard", changeFrequency: "monthly", priority: 0.8 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => {
    const languages = {
      ...Object.fromEntries(
        locales.map((l) => [l, `${SITE_URL}/${l}${route.path}`])
      ),
      "x-default": `${SITE_URL}/en${route.path}`,
    } as Record<string, string>;

    return locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    }));
  });
}
