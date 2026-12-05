import type { MetadataRoute } from "next";

// Required with `output: "export"`.
export const dynamic = "force-static";

const BASE_URL = "https://mkreinigungrottweil.de";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // PHP mailer endpoint — not part of the static site.
          "/api/",
          // Next.js writes a plain-text copy of every route next to the HTML.
          // Those payloads still serve the client router, so they stay
          // reachable but must never appear in the index.
          "/*.txt$",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
