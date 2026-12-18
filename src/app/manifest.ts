import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mentor Partners — Technology & Digital Skills Training",
    short_name: "Mentor Partners",
    description:
      "Practical IT, data, product, project, and business change training programmes led by industry facilitators.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b1f3a",
    icons: [
      { src: "/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/favicon/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
