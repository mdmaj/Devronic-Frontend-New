import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Canonical origin used for canonical URLs, Open Graph, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://your-domain.com).
 * On Vercel, the project's production domain is picked up automatically.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const SITE_URL = getSiteUrl();
export const HOME_TITLE = `${site.legalName} | Software, Web, Mobile & AI Solutions`;

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Devronic Technologies — Digital Products, Engineered.",
  type: "image/png",
};

/**
 * Per-page metadata: canonical URL plus complete Open Graph / Twitter tags so
 * child pages never inherit the generic site-level social preview.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: `/${string}`;
}): Metadata {
  const socialTitle = title ? `${title} | ${site.legalName}` : HOME_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.legalName,
      locale: "en_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
