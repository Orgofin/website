import { type MetadataRoute } from "next";

import { siteConfig } from "@/lib/seo/site";

/**
 * Web app manifest (served at /manifest.webmanifest, auto-linked by Next).
 * Enables install-to-home-screen and provides the maskable app icons. Icons
 * live in `public/brand/` and are rasterised from the delivered brand mark, which
 * carries its own opaque tile (docs/brand/brand-assets.md). Colours mirror the
 * `--page` token.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
