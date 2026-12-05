import type { MetadataRoute } from "next";
import { servicesData } from "@/config/services";
import { BASE_URL } from "@/config/seo";

// Required with `output: "export"` — the build fails without it.
export const dynamic = "force-static";

/**
 * Every entry ends with a slash because the site runs with `trailingSlash:
 * true`. Advertising `/kontakt` here would hand crawlers a URL that 301s.
 */
const withSlash = (path: string) => `${BASE_URL}${path.replace(/\/+$/, "")}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: withSlash("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: withSlash("/leistungen"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: withSlash("/kontakt"), lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: withSlash("/ueber-uns"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: withSlash("/impressum"), lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: withSlash("/datenschutz"), lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  for (const service of servicesData) {
    entries.push({
      url: withSlash(`/leistungen/${service.slug}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    for (const sub of service.subServices) {
      entries.push({
        url: withSlash(`/leistungen/${service.slug}/${sub.slug}`),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
