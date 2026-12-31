import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorParticleTrail from "@/components/ui/CursorParticleTrail";
import { site } from "@/data/site";
import { HOME_TITLE, OG_IMAGE, SITE_URL } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${site.legalName}`,
  },
  description: site.tagline,
  applicationName: site.legalName,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/images/Devronic_logo.png", type: "image/png", sizes: "172x183" }],
    apple: [{ url: "/images/Devronic_logo.png", type: "image/png", sizes: "172x183" }],
  },
  openGraph: {
    title: HOME_TITLE,
    description: site.tagline,
    url: "/",
    type: "website",
    siteName: site.legalName,
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: site.tagline,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-royal-600 focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <CursorParticleTrail />
      </body>
    </html>
  );
}
