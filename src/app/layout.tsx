import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorParticleTrail from "@/components/ui/CursorParticleTrail";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { site } from "@/data/site";
import { HOME_TITLE, OG_IMAGE, SITE_URL } from "@/lib/metadata";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

/**
 * Runs before first paint: applies the stored preference (light by default for
 * first-time visitors) and sets the `dark` class + color-scheme to prevent FOUC.
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})==="dark"?"dark":"light";var d=document.documentElement;d.classList.toggle("dark",t==="dark");d.dataset.theme=t;d.style.colorScheme=t;}catch(e){}})();`;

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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090909" },
  ],
};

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:font-semibold focus:text-on-brand"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CursorParticleTrail />
        </ThemeProvider>
      </body>
    </html>
  );
}
