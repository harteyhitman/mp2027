import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "https://mentorpartners.co.uk";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/lms", "/checkout", "/api"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
