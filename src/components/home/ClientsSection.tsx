import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { clientLogos } from "@/data/clients";
import type { ClientLogo } from "@/types";
import { cn } from "@/lib/utils";

const PLACEHOLDER_COUNT = 6;

/**
 * Clients Served — a slow, continuous logo marquee, with clearly marked
 * placeholders until approved client artwork is available.
 */
function LogoImage({
  logo,
  src,
  alt,
}: {
  logo: ClientLogo;
  src: string;
  alt: string;
}) {
  const isSvg = /\.svg(\?|#|$)/i.test(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={logo.width}
      height={logo.height}
      unoptimized={isSvg}
      sizes="(min-width: 1024px) 180px, (min-width: 640px) 26vw, 40vw"
      className="h-auto w-auto max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

function ClientLogoCard({ logo }: { logo: ClientLogo }) {
  const hasDarkVariant = Boolean(logo.darkSrc);
  const alt = logo.href ? "" : `${logo.name} logo`;
  const cardClass = cn(
    "group relative flex aspect-[3/2] w-32 shrink-0 items-center justify-center overflow-hidden rounded-[1.25rem] border border-line p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-md sm:w-40 sm:p-5",
    hasDarkVariant ? "bg-surface" : "bg-white",
  );

  const art = (
    <>
      <span
        className={cn(
          "flex h-12 w-full items-center justify-center",
          hasDarkVariant && "dark:hidden",
        )}
      >
        <LogoImage logo={logo} src={logo.src} alt={alt} />
      </span>
      {logo.darkSrc && (
        <span className="hidden h-12 w-full items-center justify-center dark:flex">
          <LogoImage logo={logo} src={logo.darkSrc} alt={alt} />
        </span>
      )}
    </>
  );

  return (
    <div role="listitem" className="shrink-0">
      {logo.href ? (
        <a
          href={logo.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${logo.name} — opens in a new tab`}
          className={cardClass}
        >
          {art}
        </a>
      ) : (
        <div className={cardClass}>
          {art}
          <span className="sr-only">{logo.name}</span>
        </div>
      )}
    </div>
  );
}

function PlaceholderLogoCard() {
  return (
    <div role="listitem" className="shrink-0">
      <div className="flex aspect-[3/2] w-32 shrink-0 flex-col items-center justify-center gap-2 rounded-[1.25rem] border border-dashed border-line-strong bg-mist/50 p-3 text-center sm:w-40 sm:gap-2.5 sm:p-4">
        <span
          aria-hidden
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-dashed border-line-strong bg-raised text-faint sm:h-10 sm:w-10"
        >
          <ImageIcon className="h-4 w-4" />
        </span>
        <span aria-hidden className="type-eyebrow text-muted">
          Logo pending
        </span>
        <span className="sr-only">Client logo placeholder — awaiting approved artwork</span>
      </div>
    </div>
  );
}

function LogoMarqueeGroup({ duplicate }: { duplicate: boolean }) {
  return (
    <div
      aria-hidden={duplicate}
      role="presentation"
      className="flex w-max min-w-[100vw] shrink-0 items-center justify-center gap-4 px-4 sm:gap-6 sm:px-6"
    >
      {clientLogos.length > 0
        ? clientLogos.map((logo) => <ClientLogoCard key={logo.name} logo={logo} />)
        : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
            <PlaceholderLogoCard key={index} />
          ))}
    </div>
  );
}

export default function ClientsSection() {
  const hasClients = clientLogos.length > 0;

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative overflow-hidden border-t border-line bg-canvas py-14 sm:py-16 lg:py-20"
    >
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 top-10 select-none font-display text-[15vw] font-bold uppercase leading-none text-ghost/[0.035]"
      >
        Clients
      </p>

      <div className="container relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Clients served</Eyebrow>
            <h2 id="clients-heading" className="mt-5 max-w-2xl type-h2 text-strong">
              Trusted by the{" "}
              <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">
                teams we work with
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md type-lead text-ink">
              Organizations that trust Devronic with their digital products. We publish
              client names and logos only after receiving approval.
            </p>
          </Reveal>
        </div>

        <div
          role="list"
          aria-label={hasClients ? "Client logos" : "Client logo placeholders"}
          className="relative -mx-5 mt-10 overflow-hidden sm:-mx-6 lg:mt-12"
        >
          <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none">
            <LogoMarqueeGroup duplicate={false} />
            <LogoMarqueeGroup duplicate />
          </div>
        </div>

        {!hasClients && (
          <Reveal delay={0.15} className="mt-8">
            <div className="rounded-[1.5rem] border border-line bg-mist/60 px-6 py-5 sm:px-8">
              <p className="max-w-3xl type-body text-ink">
                <span className="font-semibold text-strong">
                  These logo tiles are placeholders.
                </span>{" "}
                Only genuine client logos — supplied or verified by Devronic and approved
                for publication — will appear here.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
