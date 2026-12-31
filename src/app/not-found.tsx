import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LogoMark from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for doesn't exist or may have moved.",
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <section className="bg-gradient-wash pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-32">
      <div className="container flex flex-col items-start">
        <LogoMark className="h-16 w-16" />
        <p className="mt-8 font-display text-7xl font-semibold text-outline-navy" aria-hidden>404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-800 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-royal-600 px-8 py-3.5 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-royal-700">
            Back to home <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <Link href="/services" className="inline-flex items-center rounded-full border border-navy-200 bg-white px-8 py-3.5 font-semibold text-navy-800 transition-all hover:-translate-y-0.5 hover:border-royal-600 hover:text-royal-700">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
