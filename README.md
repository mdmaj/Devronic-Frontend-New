# Devronic Technologies — Website (Next.js)

New official frontend, rebuilt from scratch with **Next.js (App Router) + TypeScript + Tailwind CSS**.
The previous React + Vite implementation is kept only as a content/asset reference;
its audit (`DEVRONIC_WEBSITE_AUDIT.md`) and redesign blueprint (`DEVRONIC_REDESIGN_BLUEPRINT.md`)
are preserved in the repository root and were not modified.

## Stack

- Next.js 15 (App Router, Server Components by default) + React 19
- TypeScript, Tailwind CSS 3, Framer Motion (reveals, hero choreography, interactive process timeline, mobile menu)
- GSAP ScrollTrigger used selectively (About/portfolio image parallax only)
- Lucide React icons, `next/image`
- Nodemailer for the contact form mailer (API route)

## Develop

```bash
npm install
cp .env.example .env.local   # fill EMAIL_* for the contact form mailer
npm run dev                  # http://localhost:3000
```

```bash
npm run build                # production build
npm run start                # serve the production build
npm run typecheck            # tsc --noEmit
npm run lint                 # ESLint (next/core-web-vitals + next/typescript)
```

Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to your production origin so canonical
URLs, Open Graph tags, `sitemap.xml` and `robots.txt` point at the live domain. On Vercel
the project's production domain is detected automatically.

## Routes

`/` · `/about` · `/services` · `/websites` · `/mobile-apps` · `/ai-ml` ·
`/graphic-design` · `/ui-ux` · `/ai-video` · `/contact` · branded 404 (`not-found.tsx`)

These match the legacy site's URLs (Audit §5.6) — no redirects are needed for them.
Legacy in-page anchors (`/#services`, `/#projects`) resolve to the matching home sections.

## Content & assets

- All copy lives in `src/data/` (site facts, services, projects, process, tech stack),
  transcribed verbatim from the audited existing site. No testimonials, statistics
  or client claims are invented anywhere.
- **Logo:** the retained Devronic D artwork lives at `public/images/Devronic_logo.png`
  and is rendered via `next/image` in `src/components/ui/Logo.tsx`. The browser tab icon
  is `src/app/favicon.ico` (wrapped from the same mark); the social share card is
  `public/og-image.png` (1200×630). Swap in higher-resolution masters if available — do not redraw the mark.
- **Imagery:** service and project photography lives under `public/assets/services/` and
  `public/assets/projects/` (AVIF, served through `next/image`). `public/images/*.svg`
  are abstract placeholder visuals (project/about panels).
- **Unused files kept for reference:** `public/assets/unused/` and
  `public/images/project-{saas,ocean}.svg` are not referenced anywhere in the app.

## Contact form

`POST /api/contact` validates server-side, escapes mail HTML, checks same-origin,
and drops honeypot submissions. Mail is sent via Nodemailer/Gmail using
`EMAIL_USER` / `EMAIL_PASS` / optional `EMAIL_TO` (see `.env.example`).
Without those env vars the endpoint returns 503 and the form shows its error state.

## Deploy (Vercel)

Framework preset: Next.js. No `vercel.json` rewrite is needed — App Router handles
direct deep links natively. Set the `EMAIL_*` env vars in the Vercel project.
