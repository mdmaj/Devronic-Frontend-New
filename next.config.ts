import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows isolated build/QA output directories (defaults to the standard `.next`).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    // Local abstract SVG visuals in public/images are served through next/image.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
