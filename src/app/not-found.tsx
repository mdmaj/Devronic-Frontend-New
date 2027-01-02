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
        <p className="mt-8 type-hero text-outline-navy" aria-hidden>404</p>
        <h1 className="mt-4 type-h1 text-strong">
          Page not found
        </h1>
        <p className="mt-4 max-w-md type-lead text-ink">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 type-btn text-on-brand shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-hover">
            Back to home <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <Link href="/services" className="inline-flex items-center rounded-full border border-line-strong bg-surface px-8 py-3.5 type-btn text-strong transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
