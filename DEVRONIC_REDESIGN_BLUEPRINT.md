# Devronic Technologies — Website Redesign Blueprint

## Phase 1: Design System & Architecture Planning

| Item | Detail |
|---|---|
| **Status** | Planning only. **No source file modified, no package installed, no route changed, no content deleted.** This document is the sole deliverable of Phase 1. |
| **Source of truth** | `DEVRONIC_WEBSITE_AUDIT.md` (audit date 30 Dec 2026, audited branch `main`, HEAD `c6f2b8a`). All existing copy, routes, links, assets and issue IDs (C1–C5, H1–H8, M1–M8, L1–L4) referenced below come from that audit. |
| **Approval gate** | Implementation must not begin until this blueprint is approved and the Phase 0 decisions in §13 are answered (§11.0). |
| **Deliverable** | Design tokens, component architecture, route architecture, homepage wireframe, reusable service-page specification, issue-resolution map, performance/SEO/accessibility strategy, and implementation sequence. |

### How to read this document

- **[Existing]** = exact content/behaviour verified in the audit. It is migrated, not rewritten.
- **[Proposed]** = new design/copy direction in this blueprint. It needs client approval before implementation.
- **[GATEnn]** = a decision or content item Devronic must supply or confirm before the dependent work can launch. Gates never block *planning*; they block *launch* of the dependent piece. Nothing marked GATE may be filled with invented content.
- Section references like “Audit §3.2” point to the audit, not to this blueprint.

### Non-negotiables (from the brief)

1. Retain the existing blue “D” logo artwork. It is re-compressed and re-sized if needed — **never redrawn or replaced**.
2. Preserve the working stack: **React 18, Vite 5, JavaScript/JSX, React Router DOM, plain per-component CSS**. No framework migration, no TypeScript migration, no CSS-framework adoption in this redesign.
3. **Do not invent** statistics, testimonials, client names, metrics, dates, awards, or legal copy. Where the audit found none, this blueprint plans an empty, gated slot — not placeholder copy.
4. Preserve business functionality: all 8 existing URLs (or deliberate redirects), the contact-form-to-email flow (`EMAIL_USER`/`EMAIL_PASS`/`EMAIL_TO` contract), all 6 service portfolios and their outbound proof links, social links, and contact details (Audit §5.6).

---

## 1. Evidence base & constraints

### 1.1 What exists today (audit summary)

| Area | Verified finding |
|---|---|
| Stack | React 18.2 + Vite 5.1.4 + JS/JSX + React Router DOM 7.6.2, plain CSS (32 files). Tailwind 4 is installed/PostCSS-wired but **never applied** (no directive, no config, no utilities) — dead config, see §4.5. |
| Routes | 8: `/`, `/services` (orphan, nothing links to it), `/websites`, `/mobile-apps`, `/ai-ml`, `/graphic-design`, `/ui-ux`, `/ai-video`. No 404 route. |
| Live content | Hero, About paragraph, 6 services, 3 projects (implemented **twice**), 4 process steps, tech logos, contact form. No testimonials, stats, legal pages, or per-page metadata. |
| Hidden content | Complete Team (6 people) and Collaborators (2 entries) sections **imported in `App.jsx` but never rendered**. Long-form About/Mission text exists only in an orphan component (Audit §3.4). |
| Assets | 80 files / **57 MB** in `public/`; several 1–6.5 MB PNGs; 7 unused files; 1 broken reference (`angular.svg` vs misspelled `anjular.svg`). Logo duplicated 3×. |
| Performance | Verified build: **single JS chunk 1,176.67 kB (gzip 354 kB)**, CSS 50.38 kB. Google Fonts stylesheet linked **3× identically** (4 families, all weights). Full-screen three.js fluid background site-wide. Up to 3+ competing Lenis instances. |
| Health | `npm run lint` **fails: 233 problems (230 errors, 3 warnings)**. Build succeeds. No tests, no CI, no `.env.example`, default Vite README/package name. |
| Brand tension | Logo is blue (navy→bright blue); the site’s dominant colour is purple `#7057dc` on black. The two never meet (Audit §4.5). **This redesign resolves the tension in favour of the logo** — see §2. |

### 1.2 Stack decisions for the redesign

| Layer | Decision | Rationale |
|---|---|---|
| React 18.2 / Vite 5 / JS-JSX / React Router DOM 7 | **Preserve exactly** | Brief requirement; audit §9.2 confirms the base is sound. No major-version alignment exercise in this redesign. |
| Styling | **Plain CSS custom-property tokens + co-located component CSS** (existing architecture, disciplined) | Tailwind is installed but unused; adopting it now would be a gratuitous migration. Token file replaces 100+ hard-coded hex/`!important` values. Dead Tailwind/PostCSS config is removed only in the implementation cleanup phase (§11.7), after a grep confirms zero usage — not by assumption. |
| Animation budget | **Keep the libraries only where they earn their weight** (§10.4) | Default for new code: native scroll + `IntersectionObserver` reveals. `three` survives only as a lazy, home-only hero visual. GSAP/Lenis pinned-scroll systems are retired by default. Final keep/remove per library is a measured Phase 3 checkpoint, not a silent rewrite. |
| Backend | `api/send-email.js` (Nodemailer/Gmail) **contract preserved**, implementation hardened (§10.6) | Business functionality must not change silently. |
| Deployment | Vercel SPA rewrite + function shape **preserved** (§5.5) | Direct deep links to all routes keep working. |

---

## 2. Creative direction — translated into rules

**Positioning:** a premium international software-engineering and digital-innovation company. Light, editorial, confident — the opposite of the current black/purple template look.

### 2.1 Principles

1. **Light surface, navy ink.** White and very-light-blue-grey backgrounds; Deep Navy carries headings and body ink. The site is never a dark theme.
2. **Blue is the brand; gradients are seasoning, not structure.** Navy → Royal → Electric → Cyan is reserved for: the logo, the hero visual, primary-button hover, thin rules, icon tiles, and focus states. Headings are solid navy (the current animated purple-gradient heading text is retired — it also fails small-text contrast, Audit §6.4).
3. **Editorial typography does the work.** Oversized Space Grotesk headlines, generous leading, numbered sections (`01 — Services`), asymmetric 7/5 and 5/7 column splits, ragged-left alignment only where it reads intentionally.
4. **Whitespace over decoration.** Section padding ≥96 px desktop (§3.3). Borders are 1 px hairlines; cards are white on light-grey with a subtle border and shadow — no glassmorphism, no glow-soup, no tilt-glare cards.
5. **One idea per section.** Each homepage section (§6) has one job and one eyebrow label. Repetitive equal-card grids are avoided except where the content genuinely is a set (team members, portfolio items).
6. **Motion whispers.** One fade/rise reveal per section, the hero visual’s slow drift, hover lifts ≤4 px. No pinned horizontal scroll traps, no competing smooth-scroll instances, everything honours `prefers-reduced-motion`.

### 2.2 Anti-patterns carried over from the current site (explicitly retired)

| Retired | Replaced by |
|---|---|
| Black `#000` page, purple LiquidEther fluid background on every route | Light background; hero-only blue/cyan visual (§6.2) |
| Fake 2.4 s percentage loader gating all content (C5) | Content renders immediately; local skeleton only for lazy route chunks (§10.1) |
| `GradientText` purple→white animated headings everywhere | Solid navy Space Grotesk headings + eyebrow labels (§3.2) |
| Dual Projects implementations (desktop pinned stack + mobile horizontal), duplicate `id="projects"` (C2) | **One** responsive Projects component, one data source, one `id` (§6.6) |
| 3D tilt/glare `CometCard` service cards | Editorial numbered service rows/cards on hairline borders (§6.4) |
| Glass pill navbar, dead anchors, Home-only nav on subpages | Clean white header, full nav on every route, logo = Home link (§6.1) |
| Triple Google Fonts (4 families, all weights) | One link: Space Grotesk + Inter, limited weights (§3.2) (H3) |
| Autoplaying modal video, mouse-only cards, placeholder-only form labels | Accessible portfolio viewer & labelled form (§7.3, §8.3) (H5) |

---

## 3. Design tokens

Tokens live in **`src/styles/tokens.css`** as CSS custom properties, imported once before all component CSS. Target architecture is mobile-first (`min-width`) for redesigned files (§4.4); breakpoints below are the single shared scale. CSS variables cannot be used inside `@media` queries, so the breakpoint values are mirrored as constants in `src/lib/breakpoints.js` (JS `matchMedia` checks) and documented in `tokens.css` comments — one value, two notations, kept in sync by review.

### 3.1 Colour

Derived from the retained logo (navy → royal blue → bright blue) extended with cyan for highlights. Purple is removed entirely.

**Navy scale (ink, headings, footer)**

| Token | Hex | Primary use |
|---|---|---|
| `--navy-50` | `#EEF3F9` | Subtle fills, table/readout backgrounds |
| `--navy-100` | `#D9E4F1` | Hover fills on light |
| `--navy-200` | `#B3C9E0` | Strong borders (focus-adjacent surfaces) |
| `--navy-300` | `#84A6C9` | Disabled ink on white only |
| `--navy-400` | `#4F7DB0` | Icon secondary strokes |
| `--navy-500` | `#2A5C94` | Secondary text on navy surfaces |
| `--navy-600` | `#173F71` | — |
| `--navy-700` | `#102F57` | Footer background start |
| `--navy-800` | `#0A2242` | **Deep Navy** — headings, footer, dark sections |
| `--navy-900` | `#07182F` | Hero visual deepest material |
| `--navy-950` | `#040E1D` | Text on cyan tints |

**Royal Blue scale (primary interactive)**

| Token | Hex | Primary use |
|---|---|---|
| `--royal-50` | `#EEF3FF` | Icon-tile tint, selected states |
| `--royal-100` | `#DAE5FF` | Chip backgrounds |
| `--royal-200` | `#B7CBFF` | Borders on tinted surfaces |
| `--royal-300` | `#84A9FF` | On-navy accents |
| `--royal-400` | `#4C7DFF` | Decorative chart strokes |
| `--royal-500` | `#205EFF` | Gradient mid-stop only |
| `--royal-600` | `#0F4ED8` | **Primary buttons, links** (white text on this = AA for normal text) |
| `--royal-700` | `#0C3FB2` | Primary hover/pressed |
| `--royal-800` | `#0E348F` | — |
| `--royal-900` | `#0F2D70` | — |

**Electric Blue & Cyan (highlights — decorative or on navy)**

| Token | Value | Use rule |
|---|---|---|
| `--electric-300` | `#66B8FF` | On-navy highlights, chart lines |
| `--electric-400` | `#2E9BFF` | Focus ring, hover underline |
| `--electric-500` | `#0A84FF` | Gradient stop, large-graphic accents. **Never small text on white.** |
| `--cyan-300` | `#4DD8F0` | On-navy only |
| `--cyan-400` | `#14BFE3` | On-navy, gradient stop |
| `--cyan-500` | `#06B6D4` | Gradient stop, hero particles. **Never body text on white.** |
| `--cyan-600` | `#0891B2` | On-white large/decorative only |

**Semantic tokens (components consume these, not the scales)**

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FFFFFF` | Page background |
| `--bg-subtle` | `#F4F7FA` | Alternate section background (very light blue-grey) |
| `--bg-muted` | `#EBF1F6` | Input fills, skeleton blocks |
| `--surface` | `#FFFFFF` | Cards on `--bg-subtle` |
| `--text-strong` | `--navy-800` | H1–H3, card titles |
| `--text-body` | `#344A5E` | Body copy (AA on white & `--bg-subtle`) |
| `--text-muted` | `#5E7186` | Captions, secondary text — **verify ≥4.5:1 on both backgrounds at QA**; if it fails on `--bg-subtle`, darken to `#54687E` |
| `--text-on-dark` | `#FFFFFF` | Footer/dark-band text |
| `--text-on-dark-muted` | `#B9CCDE` | Footer secondary text on `--navy-800` |
| `--border` | `#D8E2EC` | Hairline borders, card edges, dividers |
| `--border-strong` | `#B9CCDE` | Hover/emphasis borders |
| `--success` | `#0E7C5B` (text) / `--royal-50` bg tint | Form success only — keeps the current emerald *role* without the old palette clash |
| `--error` | `#B42318` | Form errors, `aria-describedby` text |
| `--focus-ring` | `rgba(10,132,255,.35)` | 3 px ring (§3.4) |
| `--gradient-brand` | `linear-gradient(135deg,#0A2242 0%,#0F4ED8 48%,#0A84FF 76%,#06B6D4 100%)` | Logo-adjacent moments: hero visual accents, eyebrow rule, primary-button hover sweep, icon tiles. **Never** heading/body text fill. |
| `--gradient-wash` | `linear-gradient(180deg,#EEF3FF 0%,#E6F9FE 100%)` at ≤12% visual weight | Hero/CTA band background wash behind content, over `--bg` |

**Contrast rules:** royal-600 is the only blue used for link/button *text* on white. Cyan/electric-500 are decorative or on-navy. Every text/background pairing in §6/§7 is checked in the QA pass (§12); gradient text is banned for content (§2.1.2).

### 3.2 Typography

- **Headings: Space Grotesk** (500 · 600 · 700). **Body/UI: Inter** (400 · 500 · 600). No other families. Fallbacks: `"Space Grotesk","Inter",system-ui,sans-serif` / `"Inter",system-ui,-apple-system,"Segoe UI",sans-serif`.
- **Loading (fixes H3):** exactly **one** `<link>` in `index.html`:
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap`
  with `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` (`crossorigin`). Roboto, Roboto Condensed, Poppins and Baloo Bhai 2 are dropped (Audit §4.4 — only Baloo/Poppins/Roboto were referenced; the redesign standardises on the brief’s pairing).
- Self-hosting is a Phase 7 optimization option only if measurement justifies it; it is not required to hit budget (§10.3) and must not be assumed in Phase 1–6 work.

| Token | Size (fluid clamp) | Line-height | Weight / family | Use |
|---|---|---|---|---|
| `--fs-display` | `clamp(2.75rem, 6vw, 5.25rem)` | 1.04 | 600 Space Grotesk | Home hero H1 |
| `--fs-h1` | `clamp(2.25rem, 4.5vw, 3.5rem)` | 1.08 | 600 Space Grotesk | Page H1 (service/about/contact) |
| `--fs-h2` | `clamp(1.875rem, 3.4vw, 2.75rem)` | 1.12 | 600 Space Grotesk | Section headings |
| `--fs-h3` | `clamp(1.375rem, 2vw, 1.625rem)` | 1.2 | 600 Space Grotesk | Card/row titles, step titles |
| `--fs-h4` | `1.125rem` | 1.3 | 600 Inter | Card sub-titles, table heads |
| `--fs-lead` | `clamp(1.125rem, 1.6vw, 1.3125rem)` | 1.55 | 400 Inter | Section intros, hero sub |
| `--fs-body-lg` | `1.125rem` | 1.65 | 400 Inter | About body on desktop |
| `--fs-body` | `1rem` | 1.65 | 400 Inter | Default copy |
| `--fs-small` | `0.875rem` | 1.55 | 400/500 Inter | Captions, meta, footer secondary |
| `--fs-eyebrow` | `0.75rem` | 1.4 | 600 Inter, uppercase, `letter-spacing:.14em`, royal-600 | Section eyebrows, kickers |

One `<h1>` per page, strict heading order (fixes H5). The current div-based `GradientText` headings are replaced by real elements (`<h2>` etc.).

### 3.3 Spacing, container, sections

4-pt base scale: `--space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-6:24px; --space-8:32px; --space-12:48px; --space-16:64px; --space-24:96px; --space-32:128px;`

| Token | Value | Use |
|---|---|---|
| `--container-max` | `1240px` | Standard content width; `width:min(1240px,100% - 2*--gutter)` |
| `--container-wide` | `1360px` | Hero + featured projects (asymmetric layouts get room) |
| `--gutter` | `24px` desktop / `20px` ≤img768 | Side padding inside container |
| `--section-py` | `clamp(72px, 10vw, 120px)` | Standard section vertical padding |
| `--section-py-tight` | `clamp(56px, 7vw, 88px)` | Sub-bands (tech strip, CTA) |
| `--stack-*` | `--space-4/6/8/12` | Heading→lead→content rhythm |

Section shell pattern (§4.2 `Section` component): optional `--bg-subtle` alternating, top hairline `--border` where it separates two white sections, eyebrow + H2 + lead block constrained to ~68ch / `720px` unless the layout is deliberately asymmetric.

### 3.4 Radii, borders, shadows, focus, z-index

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | `6px` | Chips, small tags |
| `--radius-sm` | `10px` | Inputs, small buttons |
| `--radius-md` | `14px` | Buttons default, portfolio cards |
| `--radius-lg` | `20px` | Service/project cards, panels |
| `--radius-xl` | `28px` | Hero visual panel, CTA band |
| `--radius-pill` | `999px` | Hero CTAs, pills, marquee chips |
| `--radius-full` | `50%` | **Logo hover ring only if needed — the logo itself is not circular-cropped by default** (Audit §4.1: current nav masks it into a circle; redesign displays the artwork `contain`, uncropped, unless Devronic confirms the circle crop is brand-intended [GATE01]) |
| `--border-width` | `1px` | All hairlines (`1px solid var(--border)`) |
| `--shadow-sm` | `0 1px 2px rgba(7,24,47,.06), 0 1px 3px rgba(7,24,47,.05)` | Resting cards |
| `--shadow-md` | `0 8px 24px rgba(7,24,47,.08), 0 2px 6px rgba(7,24,47,.05)` | Hover cards, header on scroll |
| `--shadow-lg` | `0 24px 48px rgba(7,24,47,.12), 0 4px 12px rgba(7,24,47,.06)` | Modal, hero panel (soft, navy-based — never coloured glow) |
| `--focus-ring` | `0 0 0 3px var(--focus-ring-colour)` + `outline:2px solid transparent; outline-offset:2px` | `:focus-visible` on every interactive element (fixes near-absent focus styles, H5) |
| `--z-header` 100 · `--z-mobilemenu` 90 · `--z-modal` 200 · `--z-skiplink` 300 | Layering scale | |

No `!important` in new code (target: zero in redesigned files; the current 100+ occurrences die with the files they protected, Audit §6.1). If a legacy file temporarily needs one during phased migration, it is logged and removed when that file is replaced.

### 3.5 Breakpoints (fixes the 481–600 px dead zone, C2)

Mobile-first `min-width` for all redesigned CSS. **Every layout must be fully designed between 0–639 px** — there is no width at which content disappears.

| Name | Query | Layout behaviour |
|---|---|---|
| `base` | `< 640px` (includes the old 481–600 px dead zone) | Single column; stacked projects; service rows stack; nav hamburger |
| `sm` | `≥ 640px` | Two-column card grids begin; footer 2 cols |
| `md` | `≥ 768px` | Header full nav (hamburger off); services 2-col; process 2×2 |
| `lg` | `≥ 1024px` | 12-col asymmetric splits; process 4-col; footer 4 cols |
| `xl` | `≥ 1280px` | Container-wide hero/projects at full measure; type at max clamp |

JS mirror (`src/lib/breakpoints.js`): `BREAKPOINTS = { sm:640, md:768, lg:1024, xl:1280 }` + `useMediaQuery` hook only where behaviour (not just layout) changes — e.g. hero-visual quality tier. Layout switching is CSS-only.

### 3.6 Buttons, links, chips, form controls

**Buttons** (`.btn` in `ui/Button.jsx`): Inter 600, no uppercase, arrow glyph (`→` SVG) optional trailing on CTAs. Min touch target 44 px.

| Variant | Rest | Hover | Use |
|---|---|---|---|
| `--primary` | `background:var(--royal-600); color:#fff; radius:var(--radius-pill)` (hero) / `--radius-md` (inline) | `background:var(--royal-700)` + optional gradient sweep border only on hero | Page’s single main conversion action |
| `--secondary` | `background:#fff; color:var(--navy-800); border:1px solid var(--border-strong)` | `border-color:var(--royal-600); color:var(--royal-700)` | “Explore services”, “View live” |
| `--ghost` (dark surfaces) | Transparent, `color:#fff`, border `rgba(255,255,255,.35)` | Border `electric-300` | Footer/CTA-band secondary |
| `--text` | No box; `color:var(--royal-600)`, underline offset animated | `color:var(--royal-700)` | Inline “Learn more →” (real `<a>`/`<Link>`) |

Sizes: `--btn-md` height 48 px, padding-inline 28 px, font 1rem; `--btn-lg` height 56 px, padding-inline 36 px, font 1.0625 rem (hero); `--btn-sm` height 40 px (header CTA, table actions). States: `:focus-visible` ring (§3.4); `:disabled`/`aria-disabled` 55% opacity + `not-allowed` (form sending state reuses this); loading state swaps label to “Sending…” with `aria-busy` (preserves current UX wording, §8.3).

**Chips/tags:** `--fs-small` 500, `--royal-50` bg, `--royal-700` text, `--radius-pill`, 6×12 px padding. Used for portfolio categories and tech names — text labels, not logo-only meaning (fixes generic `alt="tech"`).

**Form controls** (contact, §8.3): height 52 px, `--radius-sm`, 1 px `--border-strong`, `--bg` fill on white sections / `--bg-muted` on subtle; focus border royal-600 + ring; error border `--error` + described-by message; labels are real `<label>` elements (never placeholder-only).

### 3.7 Cards

| Card | Spec |
|---|---|
| **Service entry** (home + index + related) | White, `--border`, `--radius-lg`, `--shadow-sm`; resting flat. Icon tile 48 px `--royal-50` with royal-600 inline-SVG icon. Hover (fine pointers only): translateY(-3px), `--shadow-md`, border `--royal-300`. Whole card is one `<a>` (keyboard/AT correct — replaces `<div onClick>`). Number `01–06` in `--fs-small` muted mono-alignment (Space Grotesk numerals). |
| **Project (featured)** | Editorial split, not a uniform grid tile (§6.6): image `--radius-lg` with `--shadow-md`, text block with H3, description, tech chips (text), “View live ↗” text-button **only where a live URL exists in data**. |
| **Portfolio card** (service pages) | Image 4:3, `--radius-md`, category chip overlay bottom-left on image (white 92% bg), title + description below. Releases to modal/viewer via a real `<button>` wrapping the card media (`aria-haspopup="dialog"`). |
| **Team card** | Photo 4:5 crop, name H3, exact role (small muted), LinkedIn icon-button with `aria-label="‹Name› on LinkedIn"`. |
| **Step card** (process) | Borderless on `--bg-subtle`: big outlined number `01`, H3, exact step copy, optional small image `--radius-md`. Number is decorative (`aria-hidden`) + visually-hidden step text for AT. |

### 3.8 Navigation & footer tokens

- Header height `76px` desktop / `64px` mobile; content in `--container-max`. Resting: `--bg` with bottom hairline `--border` appearing on scroll (`--shadow-sm` added past 8 px scroll). Background `rgba(255,255,255,.92)` with `backdrop-filter: blur(8px)` **only** on the header (functional legibility, not a glassmorphism theme).
- Nav links: Inter 500 `0.9375rem`, `--text-body`, 24 px gaps; active-route link `--royal-700` + 2 px electric underline. Header CTA = primary `--btn-sm`.
- Footer: `--navy-800` background, `--text-on-dark` headings, `--text-on-dark-muted` body/links, top area in 4 cols (§6.11), bottom bar hairline `rgba(255,255,255,.14)`.

### 3.9 Motion tokens

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,.61,.36,1)` | Reveals, hovers |
| `--dur-fast` | `160ms` | Hover colour/border |
| `--dur-med` | `320ms` | Card lift, menu panel |
| `--dur-slow` | `600ms` | Section reveal (once, `IntersectionObserver`, unobserved after firing) |
| Reduced motion | `@media (prefers-reduced-motion: reduce)`: durations → `0.01ms`, marquee paused, hero visual static, reveals instant, `scroll-behavior:auto` | **Global rule in `base.css`** — fixes H5’s “no reduced-motion support” beyond the tech marquee |

Smooth scrolling: **native** `scroll-behavior:smooth` (CSS, reduced-motion-gated) + router scroll management (§5.4). No Lenis/GSAP scroll hijacking in the target architecture (H4).

---

## 4. Component architecture

### 4.1 Target structure (JS/JSX, plain CSS — same stack, clean seams)

```
src/
├── main.jsx                     # root render; imports styles/index.css; NO loader gate, NO unused ScrollProvider
├── App.jsx                      # BrowserRouter + Header/Footer shell + Routes + ScrollManager + lazy pages
├── styles/
│   ├── tokens.css               # §3 custom properties (+ breakpoint mirror comments)
│   ├── base.css                 # reset, body, focus-visible, reduced-motion, visually-hidden, skip-link
│   └── index.css                # imports tokens → base → utilities (only importer of globals)
├── lib/
│   ├── breakpoints.js           # {sm,md,lg,xl} constants + matchMedia helper
│   ├── scroll.js                # scrollToHash(id, {offset}) used by ScrollManager + footer context links
│   └── validation.js            # contact rules shared in shape with api/ (client copy of rules, §8.3)
├── data/
│   ├── company.js               # name, address, phone, email, socials (Audit §3.1/§5.4 — single source)
│   ├── services.js              # 6 services: copy, illustration, detail-page data (§7.4 schema)
│   ├── projects.js              # 3 featured projects + live links (single source home + /websites)
│   ├── process.js               # 4 steps (exact copy)
│   ├── techStack.js             # named tech list w/ fixed angular asset (§6.5)
│   ├── team.js  collaborators.js# hidden-section data, rendered only if GATE03 passes (§6.7)
│   ├── testimonials.js          # EMPTY by design — renders nothing until GATE05 (§6.9)
│   └── navigation.js            # header/footer link model (§5.4)
├── components/
│   ├── layout/
│   │   ├── Header.jsx/.css      # logo link, nav, CTA, accessible mobile menu
│   │   ├── Footer.jsx/.css      # context-aware Router links (fixes C1)
│   │   ├── Container.jsx        # width wrapper (max / wide)
│   │   ├── Section.jsx          # eyebrow/h2/lead shell + id + tone prop
│   │   └── SkipLink.jsx (in Header markup is also acceptable — one implementation, documented)
│   ├── ui/
│   │   ├── Button.jsx/.css      # §3.6 variants as <a>/<button>
│   │   ├── Eyebrow.jsx          # label + brand rule
│   │   ├── Reveal.jsx           # IntersectionObserver fade-up, reduced-motion instant
│   │   ├── PortfolioViewer.jsx/.css  # ONE accessible dialog (image/video/grid modes) §7.3
│   │   └── TechMarquee.jsx/.css # accessible named-logo loop, pauses on hover/focus/reduced-motion
│   ├── sections/home/
│   │   ├── Hero.jsx/.css        # §6.2
│   │   ├── HeroVisual.jsx/.css  # §6.2 abstract-D visual (static SVG poster + lazy enhancement)
│   │   ├── AboutPreview.jsx/.css# §6.3
│   │   ├── ServicesPreview.jsx/.css # §6.4 (numbered entries from data/services.js)
│   │   ├── WhyDevronic.jsx/.css # §6.5 (+ tech strip slot)
│   │   ├── FeaturedProjects.jsx/.css # §6.6 — ONE implementation
│   │   ├── TeamAndCollaborators.jsx/.css # §6.7 — renders nothing unless GATE03
│   │   ├── Process.jsx/.css     # §6.8
│   │   └── ContactSection.jsx/.css # §6.10 home instance of contact/ContactForm
│   ├── services/
│   │   ├── ServicePage.jsx      # shared template shell (§7.2) — data-driven
│   │   ├── ServiceHero.jsx/.css
│   │   ├── PortfolioGrid.jsx/.css
│   │   ├── Capabilities.jsx/.css# optional, only when data present
│   │   ├── ServiceCtaBand.jsx/.css
│   │   └── RelatedServices.jsx/.css
│   └── contact/
│       ├── ContactForm.jsx/.css # extracted from LandingContact, §8.3 behaviour frozen
│       └── ContactInfo.jsx      # address/phone/email with tel:/mailto: links
├── pages/
│   ├── Home.jsx                 # composes sections/home/* in §6 order
│   ├── ServicesIndex.jsx        # /services canonical page (§5.2)
│   ├── About.jsx                # /about — built only if GATE04 passes (§5.3)
│   ├── ContactPage.jsx          # /contact (§5.3)
│   ├── NotFound.jsx             # /* catch-all (§5.3)
│   └── service/
│       ├── Websites.jsx  MobileApps.jsx  AiMl.jsx
│       ├── GraphicDesign.jsx  UiUx.jsx  AiVideo.jsx   # thin wrappers: import data → <ServicePage data=…/>
└── assets/
    └── logo/                    # ONE optimized logo master + favicon derived from it (GATE01 artwork unchanged)
```

`public/` holds only: `robots.txt`, `sitemap.xml`, favicon files, and **processed** images under kebab-case paths (§10.2, Appendix B). No multi-MB originals ship from `public/`.

### 4.2 Layer rules

1. **Pages compose, sections present, `data/` owns copy.** No copy strings in JSX except structural labels. This is what kills the desktop/mobile project drift and the UiUx/MobileApps duplication (M3/H8).
2. **Layout ≠ section ≠ ui.** `layout/` appears once in `App.jsx` (header/footer on every route — preserving today’s chrome behaviour, minus the global form duplication, §5.3); `ui/` pieces are route-agnostic and stateless except the viewer/menu.
3. **One form implementation** (`contact/ContactForm`) used by Home contact section and `/contact`; service pages link to `/contact?service=…` instead of mounting a second form instance.
4. **One portfolio viewer** for all six service pages (image / image-grid / video modes) — replacing six copy-pasted modal implementations.
5. **Icons:** existing approach (hand-written inline SVG) preserved. A small `ui/icons.jsx` set (arrow, external, LinkedIn/GitHub/YouTube/Instagram, service glyphs, close, menu) replaces scattered inline SVGs. If `react-icons` ends up unused after migration it is removed in the cleanup phase (Audit §7.1) — no new icon dependency is introduced either way.

### 4.3 CSS architecture

- Globals once: `styles/index.css` → `tokens.css` → `base.css` → `utilities.css` (`.container`, `.section`, `.eyebrow-text`, `.visually-hidden`). No other file imports globals.
- Component CSS co-located (`Header.css` beside `Header.jsx`), imported by its component — the existing convention, kept.
- Class naming: short BEM (`header__nav-link--active`, `project-card__media`). Prefixes prevent the cross-file collisions that forced `!important` today.
- Inline `style={{}}` only for genuinely dynamic values (marquee offset if retained, viewer aspect ratio). No Tailwind classes in new code (dead config, §1.2).

### 4.4 Migration stance

The current tree (`src/comet/**`, `src/services pages/**`, space-containing folder names — Audit §1.3) is **not** renamed in bulk on day one. Implementation replaces it section-by-section behind the new `data/` layer (§11), then deletes each legacy folder only when its replacement is verified and nothing imports it (`grep` + build). Folder names with spaces are a hygiene fix (L3), executed per migrated section, not as a big-bang rename.

### 4.5 Legacy disposition (what happens to every known orphan — decided here, executed in Phase 2–7)

| Legacy artefact (Audit §1.4/§8-M2) | Disposition |
|---|---|
| `About us/About.jsx` orphan + buried Mission copy | Copy harvested into `data/` for AboutPreview/About (§6.3, GATE04 wording approval) → component deleted |
| `Team/Team.jsx`, `Collaborator/main.jsx` (imported, never rendered, C3) | Data → `data/team.js`, `collaborators.js`; rendered **iff** GATE03 confirms people/content are current → old components deleted |
| `Collaborator/colaborator.jsx` (`TiltedCard`, never imported) | Delete (no unique content; collaborator data lives in `main.jsx`) |
| `Text Animations/BlurText.jsx` duplicate; Hero’s `SplitText.jsx` exporting `BlurText` | One `ui/Reveal`/word-reveal implementation max, or none — prototype decides; duplicates deleted |
| `ShinyText.jsx`, `TypeText.jsx` (imported, never rendered), `ActualSplit.jsx` (loader-only GSAP SplitText) | Delete with the loader (C5) unless the hero word treatment (§6.2) explicitly revives a rotating word — then exactly one small component survives |
| `GradualBlur.jsx` (+`mathjs` for `pow`/`round`) | Delete; `mathjs` dependency removed at cleanup |
| `LiquidEther.jsx` (1,204 lines, site-wide) | Retire as global background. Its `three` dependency is reused **only** if the lazy hero visual (§6.2) passes its budget checkpoint; otherwise `three` is removed too |
| `ScrollStack`/`SingleProject.jsx`, mobile `mobile.jsx`, `HowWeWork` horizontal pinning | Replaced by single responsive `FeaturedProjects` + grid `Process` (§6.6/§6.8); deleted |
| `src/components/ContactForm.css` orphan stylesheet | Delete (live form CSS moves with `ContactForm`) |
| `src/App.css` (0 bytes), `src/assets/devlogo.png` duplicate, `ScrollProvider`/`useScroll` (no consumer) | Delete; scroll handling = `lib/scroll.js` + `ScrollManager` (§5.4) |
| `CometCard` 3D tilt | Delete; service entries are real links (§6.4) |
| Unused deps: `framer-motion`, `ogl`, `@emailjs/browser`, `emailjs`, `clsx`, `tailwind-merge`, `dotenv`, unused `react-icons` imports, Tailwind/PostCSS dead config | Removed in cleanup phase **after** import-grep = 0 for each (§11.7). `motion`/`gsap`/`lenis` keep/remove decided by measurement at Phase 3 (§10.4) — default expectation: all three removed from the new home |
| `api/test-env.js` debug endpoint (M7) | **Delete in implementation** (leaks env presence + email prefix; wrong module system). Flagged here because it is a security hygiene fix, not a redesign preference |
| Dead Unsplash URLs in `mobile.jsx` | Delete with the file; never carried over (Audit §4.3) |

---

## 5. Route architecture

### 5.1 Route table (canonical plan)

| Route | Page | Status in redesign | Reached from |
|---|---|---|---|
| `/` | Home (§6) | **Canonical, preserved** | Logo, footer, 404, breadcrumbs |
| `/services` | **Services Index** — full listing of all 6 services linking to detail pages | **Promoted from orphan to canonical** (§5.2) | Header “Services”, footer, hero secondary CTA, breadcrumbs |
| `/websites` | Web Development (service template §7) | **Canonical, preserved** | Services entries (Router `<Link>`, not `<a href>` — fixes full-reload jumps, M4) |
| `/mobile-apps` | Mobile App Development | **Canonical, preserved** | ″ |
| `/ai-ml` | AI & ML Solutions | **Canonical, preserved** | ″ |
| `/ui-ux` | UI/UX Designing | **Canonical, preserved — launch gated on unique content (GATE08, §7.5)** | ″ |
| `/graphic-design` | Graphic Designing | **Canonical, preserved** | ″ |
| `/ai-video` | AI-Generated Videos | **Canonical, preserved** | ″ |
| `/about` | About | **Conditional** — built only if GATE04 (approved copy) passes; otherwise no route/link (§5.3) | Header (only when live), AboutPreview link |
| `/contact` | Contact | **New canonical page** reusing the existing form (§5.3) | Header CTA, every CTA band, service heroes (with `?service=` preselect) |
| `/*` | Custom 404 | **New** — required (currently unknown paths render an empty main, Audit §2) | — |
| `/careers` | — | **Deferred — not created** (§5.3) | Nowhere |
| `/privacy`, `/terms` (etc.) | — | **Conditional on supplied legal copy (GATE11)**; footer links render only if the pages exist | Footer (only when live) |

No existing URL is deleted or redirected away. Renamed *asset* paths (Appendix B) are internal references only; if Devronic later confirms any old asset URL was externally hot-linked, a Vercel redirect is added at cutover (§11.8) — assets are not routes.

### 5.2 The orphan `/services` route — recommendation: promote, do not redirect

**Decision: `/services` becomes the canonical Services Index page.** Rationale:

- The URL already exists and may be indexed/linked (Audit §5.6.2); keeping it as a real page preserves that equity with zero redirect risk.
- IA gain is real: today a visitor on a service page has *no* path to another service except Home + scroll (Audit §5.1). An index fixes that and gives the header a proper “Services” destination.
- A 301 `/services → /#services` was considered and rejected: it keeps the orphan’s single-section page alive under a worse URL, gives crawlers a fragment target, and solves nothing.
- Content is fully supported: the index reuses the exact 6 service titles/descriptions/illustrations already live on Home (Audit §3.2) via `data/services.js` — no new copy required.

**Supporting conventions:**

- Home’s services *preview* section gets `id="services-preview"` (not `id="services"`), so the route and the anchor never collide. Hero/CTA “Explore our services” points to `/services`.
- Legacy inbound links to `/#services` (footer today uses bare `#services`): `ScrollManager` (§5.4) treats hash `#services` on Home as an alias for `#services-preview` and scrolls there. One alias, documented, removable later.
- Footer “Services” column links **directly to the six detail routes** (today all five items point at `#services`, and AI Video is missing entirely — Audit §2/§3.2). Header “Services” → `/services`.

### 5.3 New pages — included, conditional, or deferred (evidence-based)

| Page | Verdict | Justification from audit evidence |
|---|---|---|
| **About** `/about` | **Conditional — plan included, launch gated (GATE04)** | Supported *raw material* exists: the live About paragraph (Audit §3.2), the orphan long-form Mission text (§3.4), address/contact facts, and (if GATE03 passes) team/collaborator proof. But the orphan text is unedited prose (“…dedication hard work and unwavering commitment…”) and there are no Mission/Vision/Values statements as such (§3.5). So: the page is **designed** (§6.3 expanded layout can stand alone), but it is **built and linked only after Devronic approves edited copy**. If approval isn’t given, Home keeps AboutPreview and `/about` returns 404 — no thin page ships. |
| **Careers** `/careers` | **Deferred — not in this redesign** | Zero supporting content: no roles, no application flow, no CV-handling/privacy process (§3.5). A “no open roles” page would be invented employer branding. **Future-phase requirements (GATE12):** confirmed open roles or an explicit evergreen message, work location/type per role, application method (the current mail endpoint accepts only the contact shape — a careers submission needs its own validated endpoint or a reviewed mailbox instruction), and consent/privacy wording for CVs. Until then: no route, no nav link, no placeholder. |
| **Contact** `/contact` | **Included — new canonical page** | Fully supported: the working form, exact contact details, address and validation behaviour all exist (Audit §3.2/§5.3). The page reuses `contact/ContactForm` unchanged in behaviour (§8.3), adds the `?service=` preselect for service-page CTAs, and gives every CTA a real destination (today service pages’ only conversion path is the global form below the fold, §3.3). Home keeps its contact section with the same component — one implementation, two mounts, no duplication problem because it is *one* component now. |
| **Custom 404** `/*` | **Included — required** | Today unknown paths render header+form+footer around an empty main (Audit §2). New `NotFound`: H1 “Page not found”, one-line explanation, links to Home / Services / Contact, `noindex` + title “Page not found \| Devronic Technologies”. No invented copy beyond that fixed string. |
| **Legal** (`/privacy` etc.) | **Conditional (GATE11)** | Footer already promises Privacy/Terms/Cookie links that are dead `#` anchors (M5). Redesign rule: **a legal link renders only if its page exists.** Copy must be supplied by Devronic (this blueprint does not draft legal text). If copy arrives during implementation, pages are simple `Section` shells in the same system; if not, the links are omitted at launch rather than pointing nowhere. |

### 5.4 Navigation, scrolling & anchor behaviour (fixes C1, M4)

- **Header (every route):** Logo → `/`. Links: **Services** → `/services`; **Work** → Home `#projects`; **About** → `/about` if live else Home `#about-preview`; **Contact** → primary button to `/contact`. Mobile: same links in an accessible disclosure panel (real `<button aria-expanded aria-controls>`, closes on link click/Escape/outside click — fixing Audit §5.1’s mouse-only hamburger).
- **Context-aware hash links** (`lib/scroll.js` + `ScrollManager` in `App.jsx` using `useLocation`): a `to="/#projects"`-style link navigates home first, then scrolls to the element after render (`element.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth'})` with header-offset via `scroll-margin-top` on sections — cleaner than the discarded ScrollProvider offset math). Plain pathname changes scroll to top. Footer quick links use this mechanism — **the broken `scrollToSection("about"/"contact")` targets (C1) are deleted, not patched**.
- **ID inventory (unique per page):** Home — `about-preview` (alias `aboutus` handled?), `services-preview` (alias `services`), `projects` (**once**), `process`, `contact` (replaces `contactus`; `#contactus` alias-scroll supported for legacy links). Service pages — `work` (portfolio), `contact-cta`. Viewer/dialog ids are slug-namespaced. `ScrollManager`’s alias map: `{ aboutus→about-preview, services→services-preview, contactus→contact }` so old bookmarks/inbound anchors keep working.
- **Service-page chrome:** full header nav + breadcrumb (Home / Services / ‹Service›) — replaces today’s Home-only nav on subpages.

### 5.5 Routing & deployment mechanics (preserved)

- `BrowserRouter` + `Routes` in `App.jsx`; **route-level `React.lazy`** for the six service pages, About (if any) and Contact, with a local skeleton fallback (§10.1). Home is the entry chunk; header/footer are in the shell.
- Vercel `/(.*) → /index.html` rewrite **unchanged** — direct visits/refreshes on `/ai-ml` etc. keep working. `api/**` `maxDuration:10` unchanged.
- No route uses a full-reload `<a href>` internally anymore (M4): all internal navigation is `<Link>`.

### 5.6 Per-route metadata plan (fixes H6)

Implemented with a tiny `useDocumentMeta` hook in `lib/` (no new dependency) — sets title, description, canonical (needs production domain, GATE02), OG/Twitter basics, and `noindex` on 404. Descriptions reuse *existing* copy (meta tagline Audit §3.1 and service leads §3.2) with ®approval; titles:

| Route | `<title>` pattern |
|---|---|
| `/` | `Devronic Technologies \| Software, Web, Mobile & AI Solutions` **[Proposed]** |
| `/services` | `Our Services \| Devronic Technologies` |
| `/websites` | `Web Development \| Devronic Technologies` |
| `/mobile-apps` | `Mobile App Development \| Devronic Technologies` |
| `/ai-ml` | `AI & ML Solutions \| Devronic Technologies` |
| `/graphic-design` | `Graphic Designing \| Devronic Technologies` |
| `/ui-ux` | `UI/UX Designing \| Devronic Technologies` |
| `/ai-video` | `AI-Generated Videos \| Devronic Technologies` |
| `/about` `/contact` `/*` | `About Us \| …`, `Contact Us \| …`, `Page Not Found \| …` (+`noindex`) |

OG image: one 1200×630 asset derived from the retained logo artwork on navy (creation task in Phase 6; artwork itself unchanged) — **[GATE02 domain]** required for absolute canonical/OG URLs. `robots.txt` + `sitemap.xml` list only canonical, launched routes (§5.1) — no `/careers`, no 404, no hash URLs. JSON-LD: `Organization` with factual name/logo/address/phone/email/socials only (no geo, hours, ratings — none exist).

---

## 6. Homepage wireframe (section by section)

Desktop wireframe (narrative):

```
┌ HEADER (white, hairline) ─────────────────────────────────────────────┐
│ [D logo] Devronic        Services  Work  About        [Contact →]   │
├ HERO (wide container, light wash) ────────────────────────────────────┤
│ SOFTWARE ENGINEERING &      ┌──────────────────────────────┐         │
│ DIGITAL INNOVATION          │   Abstract-D 3D visual        │         │
│ Digital products,           │   navy→royal→electric→cyan   │         │
│ intelligently engineered.   │   (static SVG poster first)  │         │
│ [lead copy]                 └──────────────────────────────┘         │
│ [Start a project →] [Explore our services]                          │
│ Design · Develop · Deploy · Disrupt                                 │
├ 01 ABOUT PREVIEW (7/5 split, image left) ─────────────────────────────┤
├ 02 SERVICES (numbered rows) ──────────────────────────────────────────┤
├ 03 WHY DEVRONIC (2×2) + TECH STRIP ───────────────────────────────────┤
├ 04 FEATURED PROJECTS (alternating editorial rows) ────────────────────┤
├ 05 TEAM & COLLABORATORS (only if GATE03) ─────────────────────────────┤
├ 06 PROCESS (4 steps) ─────────────────────────────────────────────────┤
├ 07 CONTACT (split: info | form) ──────────────────────────────────────┤
└ FOOTER (navy) ────────────────────────────────────────────────────────┘
```

Tablet/mobile: single column in the same order; hero visual below CTAs at reduced height; project rows stack image-over-text; **481–600 px is ordinary base layout** (§3.5).

Global section rules applying to §6.2–§6.10: `Section` shell (§3.3) with `eyebrow + H2 + lead`; `Reveal` once per block; `id` per §5.4; `scroll-margin-top: calc(var(--header-h) + 16px)`.

### 6.1 Navigation (Header)

- **Layout:** §3.8. Logo left (`<Link to="/">`, artwork `contain`, height 40 px desktop/34 px mobile + wordmark “Devronic” Space Grotesk 600 navy-800, with “Technologies” in `--text-muted` small next line or inline). Centre/right links, CTA right. Mobile ≤767 px: hamburger `<button>`.
- **Content source:** `data/navigation.js` + `company.js` (logo asset, Audit §4.1).
- **Visual:** white/92% + hairline on scroll; no pill/glass container.
- **Components:** `layout/Header`, `ui/Button` (CTA), skip-link to `#main`.
- **Responsive:** links collapse to panel ≤767 px; panel is a full-width drop under the header, links stack 48 px targets.
- **Interactions:** active-route underline (Router `NavLink`); menu `aria-expanded/controls`, Escape/outside-click close, focus returns to button; header gains shadow after 8 px scroll.

### 6.2 Hero

- **Layout:** Wide container, 12-col asymmetric: text cols 1–7, visual cols 8–12 (offset down 24 px for editorial tension), bottom hairline into About. Mobile: text, CTAs, visual (height ~300 px).
- **Content source:** **[Proposed copy, approval required]** — H1: “Digital products, intelligently engineered.” Lead (derived strictly from Audit §3.1 meta + §3.2 About): “Devronic Technologies designs and develops websites, mobile apps and AI-driven solutions that turn ideas into intelligent software.” Eyebrow: “Software engineering & digital innovation”. CTAs: **Start a project** → `/contact`; **Explore our services** → `/services`. Trait row (existing brand motif, Audit §3.2): “Design · Develop · Deploy · Disrupt” as static small caps — the rotating-word animation is retired unless §6.2 interaction note is approved.
- **Visual direction:** `--gradient-wash` backdrop + faint dot-grid (CSS radial-gradient dots at 4% navy) behind the visual panel only. Oversized H1 (`--fs-display`). Visual panel `--radius-xl`, white surface, `--shadow-lg` soft navy.
- **Components:** `sections/home/Hero`, `HeroVisual`, `ui/Button`, `Reveal`.
- **Responsive:** H1 clamps down (§3.2); visual panel aspect 4/3 → 16/10 mobile; trait row wraps.
- **Interactions / the 3D visual (brief requirement):** Abstract composition echoing the logo’s two flowing bands forming a “D”: two extruded curved ribbons (navy-900 → royal-600 → electric-500 → cyan-400 materials) + a sparse field of small cyan points on a tilted plane, soft ground shadow. **Implementation rule:** static inline-SVG poster (same composition, zero JS) renders first and is the permanent fallback; a **lazy `three` enhancement** (dynamic `import()` after `requestIdleCallback`/post-LCP, home route only) cross-fades in, slow idle rotation + pointer parallax **only** on fine pointers without reduced-motion. `IntersectionObserver` pauses rendering off-screen; `document.visibilitychange` pauses hidden; DPR clamped ≤1.75; canvas `aria-hidden="true"` with visually-hidden description. If the measured chunk/render cost breaches §10 budgets at the Phase 3 checkpoint, the SVG poster ships alone and `three` is removed — the design must look complete without WebGL. Reduced-motion/no-WebGL/mobile-low-power → poster only.

### 6.3 Company introduction (About preview, `id="about-preview"`)

- **Layout:** 5/7 split reversed vs hero: image left (cols 1–5, `--radius-lg`, caption chip “We Build Future-Ready Software” — existing popup copy, Audit §3.2), text right: eyebrow “About Devronic”, H2 “Turning ideas into intelligent software” **[Proposed headline; body copy is existing]**, body = the **exact live About paragraph** (Audit §3.2), link “More about us →” **only if** `/about` launches (GATE04), else omitted.
- **Content source:** Audit §3.2 paragraph verbatim; image `how we work/about.jpeg` → optimized/renamed (Appendix B). The orphan Mission paragraph (§3.4) is *not* pasted here; it is reserved for the gated `/about` page after editorial approval.
- **Visual:** `--bg` section; image with slow `Reveal` (no scroll-scrubbed word reveal — the current `TextReveal` scrub effect is retired with the pinned-scroll stack).
- **Responsive:** stack image-top ≤1023 px; caption chip stays anchored.
- **Interactions:** subtle image hover zoom (desktop, 1.02×, `--dur-med`) — decorative only.

### 6.4 Services preview (`id="services-preview"`)

- **Layout:** Editorial index, **not** a 3×2 card grid: six full-width numbered rows (01–06) in container measure. Each row: number, service icon tile, H3 title, exact one-line description, small optimized illustration thumbnail (right, desktop only), arrow. Hairline dividers. **[Proposed alternative if Devronic prefers cards:]** 2-col large cards ≥1024 px using the same data — the wireframe decision is recorded here as rows-first because the brief mandates avoiding repetitive generic cards; final pick at design approval (Phase 1 exit).
- **Content source:** `data/services.js` — exact titles/descriptions from Audit §3.2 (Web Development → Mobile App Development → AI & ML Solutions → Graphic Designing → UI/UX Designing → AI-Generated Videos), each row a Router `<Link>` to its route. Illustrations: the existing six `Services/*.png` after optimization (Appendix B).
- **Visual:** white rows on `--bg`; hover washes `--royal-50`, title → royal-700, arrow slides 4 px. Section lead: existing intro “Comprehensive digital solutions engineered to transform your vision into reality” (Audit §3.2) under H2 “Our Services”.
- **Components:** `ServicesPreview` + shared service-entry markup reused by `ServicesIndex` (compact variant) and `RelatedServices`.
- **Responsive:** thumbnail hides ≤1023 px; row stacks title/description/arrow ≤639 px; ≥44 px targets everywhere.
- **Interactions:** whole row is the link (focus ring inset); no tilt/glare.

### 6.5 Why Devronic (+ tech strip)

- **Layout:** Eyebrow “Why Devronic”, H2 **[Proposed]** “One team across your product’s whole lifecycle”, lead = existing About sub-line (Audit §3.2: “Pioneering digital transformation with innovative solutions that drive measurable business growth”) — quoted as *positioning copy*, with no numeric claims attached. Below: 2×2 differentiator blocks (≥1024 px), 1-col mobile. Then a slim full-width **tech strip**: “Built on modern technologies” (existing intro, Audit §3.2) + `TechMarquee`.
- **Content source — four blocks, each traceable to existing copy (no invented proof):**
  1. **End-to-end capability** — “Websites, mobile apps, AI/ML, design and video under one roof” (the six live services, §3.2).
  2. **AI-driven specialisation** — “Specializing in advanced IT and AI-driven solutions” (About copy, §3.2).
  3. **Structured delivery** — “A structured approach to delivering exceptional results” (HowWeWork intro, §3.2) → links visually to §6.8.
  4. **Modern foundations** — the named stack from `data/techStack.js` (Audit §3.2 list **with Angular fixed**, C4): React, Node.js, Python, Django, MongoDB, AWS, Azure, Firebase, Docker, Kubernetes, TensorFlow, Vue, Electron, Angular.
- **Visual:** numbered blocks with hairline left rules; marquee logos become **named** chips (logo + text label, `alt` = name) — pause on hover/focus, static wrapped row under reduced-motion.
- **Responsive:** blocks 2×2 → 1-col; marquee edge-fades retained.
- **Interactions:** `Reveal` stagger only.

### 6.6 Featured projects (`id="projects"` — once)

- **Layout:** Three alternating editorial rows (image 7 cols / text 5 cols, alternating sides ≥1024 px), vertical rhythm `--space-24`. Mobile/tablet (incl. 481–600 px): stacked image-over-text for **all three** — this is the C2 fix made structural: one component, visible at every width.
- **Content source:** `data/projects.js`, exact Audit §3.2/§3.3 wording (chosen desktop wording where mobile drifted, §3.2 #3): Restaurant Management SaaS Platform; Oceanographic Data Chatbot; Real Estate Web Platform — with their descriptions and tech *names* (React, Node, MongoDB / Python, Django, React / React, AWS, Firebase) as text chips (plus logo glyphs if optimized assets exist). **Live links only where they exist:** Chatbot → `float-ai.vercel.app`, Real Estate → `devinehomz.com`; SaaS has no URL in the audit — its button is omitted until GATE06 supplies one. No client names/metrics (none exist).
- **Visual:** image `--radius-lg` + `--shadow-md`, hover slight scale; H3 + body + chips + text-link. Eyebrow “Featured work”, H2 “Our Projects”, lead = existing “Showcasing our latest innovations and successful client solutions”.
- **Components:** `FeaturedProjects` (single responsive implementation; deletes `Projects`/`SingleProject`/`mobile.jsx`).
- **Responsive:** as above; images `srcset` 640/1024/1440 with explicit dimensions (no CLS, §10.2).
- **Interactions:** `Reveal`; external links `target=_blank rel="noopener noreferrer"` with visible “opens in new tab” cue in `aria-label`.

### 6.7 Team & collaborators — conditional (§6 order item 7)

- **Gate:** renders **only if GATE03** (Devronic confirms the six people, roles, photos and LinkedIn URLs in Audit §3.4 are current and approved for publication). If not confirmed: section absent, no empty shell, no nav link.
- **Layout (if live):** Eyebrow “Our team”, H2 “Our Team”, lead = existing intro (§3.4). Grid: 3 cols ≥1024 px, 2 cols ≥640 px, 1 col below. Cards per §3.7 with **real alts** (person names — fixes empty `alt=""`). Below, a quieter collaborators sub-block (2 entries: Muqarrib Jafri, Work Lyft — exact bios/links §3.4) as horizontal rows with thumbnail + external link.
- **Content source:** `data/team.js` / `collaborators.js` transcribed verbatim from Audit §3.4 (names, roles, LinkedIn slugs, bios, Instagram/WorkLyft URLs).
- **Responsive/interactions:** photos lazy-loaded except first row; LinkedIn icon-buttons `aria-label`s; external-link rel rules as §6.6.

### 6.8 Development process (`id="process"`)

- **Layout:** 4 steps as a responsive timeline grid: 4 cols with connecting hairline ≥1024 px; 2×2 ≥640 px; vertical line 1-col below. Replaces the GSAP pinned horizontal scroll (mobile scroll-trap risk, Audit §6.2).
- **Content source:** `data/process.js` — exact titles/descriptions (Discovery & Planning; Design & Development; Testing & Deployment; Support & Maintenance, Audit §3.2) + the four `how we work/` photos (optimized).
- **Visual:** big `01–04` numerals (royal-100 fill text behind title), H3, copy, 16:9 image `--radius-md`. Eyebrow “How we work”, H2 existing heading (case-normalised “How We Work”), lead existing intro.
- **Interactions:** `Reveal` stagger; no pinning/scrubbing at any width.

### 6.9 Testimonials — omitted at launch

No verified testimonial content exists anywhere (Audit §3.5). **The section is not built.** A data contract is reserved (`data/testimonials.js` = `[]` with documented required fields: quote, person, role/company, permission/source, date) and `Testimonials` renders nothing while empty. Launching it requires GATE05 (real, consented, attributable quotes supplied by Devronic). This reserves the slot without inventing a single word.

### 6.10 Contact CTA (`id="contact"`)

- **Layout:** `--bg-subtle` section, split: left (5 cols) eyebrow “Contact”, H2 = existing **“Let's Build Something Great Together”**, existing supporting paragraph (§3.2), then `ContactInfo` (phone/email as `tel:`/`mailto:` links — new, using exact values; address as text). Right (7 cols): white form panel `--radius-lg` `--shadow-md` containing `ContactForm`.
- **Content source:** Audit §3.2 contact block + §8.3 form spec (labels/validation preserved, dropdown corrected to the six services + “Other” — fixing the current omissions/mismatches, H7).
- **Responsive:** stack ≤1023 px, info above form; panel padding shrinks.
- **Interactions:** §8.3 (inline errors, sending/success/error states with exact existing messages).

### 6.11 Footer

- **Layout:** Navy (`--navy-800`) §3.8. Top: 4 cols ≥1024 px (brand blurb col wider), 2 cols ≥640 px, 1 col below. Bottom bar: © dynamic year (existing behaviour) + legal links **only if live** (GATE11) + “Back to top” button.
- **Content source:** exact Audit §3.2 footer copy (blurb, address/phone/email), socials §5.4 (LinkedIn, GitHub, YouTube, Instagram — icon buttons with `aria-label`s, external-link rules). Quick Links: Home `/`, About (context-aware §5.4), Services `/services`, Projects context-aware `#projects`, Contact `/contact`. Services column: **all six** detail routes (fixes missing AI Video + dead `#services` links).
- **Visual:** logo (retained artwork, white-bg contexts fine on navy via its transparent master) + wordmark; headings `--fs-eyebrow` in `electric-300`; link hover `electric-300` underline.
- **Interactions:** all links Router/context-aware (C1 closed); socials open new tab with labels.

---

## 7. Service page template (one specification, six presentations)

### 7.1 Principle

All six routes share one shell (`services/ServicePage`) driven by a `data/services.js` entry (§7.4). Per-service individuality comes from **data** — hero visual, portfolio items/media type, accent imagery — never from forked components. This directly retires the six copy-pasted grid/modal implementations and ~3,000 B CSS clones (M3).

### 7.2 Shared shell (top → bottom)

1. **Breadcrumb:** Home / Services / ‹Service› (`aria-label="Breadcrumb"`, current page `aria-current`).
2. **Service hero:** eyebrow “Service”, H1 = service name, lead = exact existing one-liner (Audit §3.3), CTAs: **Start a project** → `/contact?service={slug}` (primary), **See our work** → `#work` (secondary). Right/below: the service’s optimized illustration (or unique visual per §7.5). Asymmetric 7/5 ≥1024 px.
3. **What’s included (conditional):** deliverables list from data — **renders only if GATE07 copy is supplied/approved** for that service; otherwise absent (never invented bullets).
4. **Portfolio (`id="work"`):** `PortfolioGrid` (§7.3 data below).
5. **Capabilities/tools strip (conditional):** named tech/tools from data only where traceable to the audit (§7.5 notes); omitted if empty.
6. **Process mini-strip:** the shared 4 steps in compact form (links to Home `#process` for detail) — same data, no new copy.
7. **CTA band:** navy panel: “Have a project in mind?” **[Proposed short string — or reuse existing “Let's Build Something Great Together” for zero new copy; recommend reuse]** + button → `/contact?service={slug}` + phone/email text links.
8. **Related services:** 3 entries (all others reachable via `/services`): compact service entries from data, excluding self.

### 7.3 Portfolio viewer specification (one accessible implementation)

- **Grid:** cards per §3.7 (2 cols ≥1024 px, 1 col below; graphic-design collections may use 2-col with taller media). Card media is a `<button>`; Figma/live items render their external action as a button-styled `<a>` instead of opening the viewer.
- **Dialog:** native semantics hand-rolled to the dialog pattern (no new dep): `role="dialog" aria-modal="true" aria-labelledby`, backdrop click + **Escape** close, **focus trap + return focus** to the opening card, body scroll-lock, scrollable panel with `--radius-lg`. Prev/next within the collection where items are a set (graphic posts).
- **Modes:** (a) *single image* (websites: thumbnail → optimized full image; alt from data); (b) *image grid* (graphic design: post sets, lazy thumbs, click enlarges in-viewer); (c) *video* (AI video: `<video controls preload="none" playsInline poster={thumb}>` — **autoplay removed**; plays on explicit user action, which also fixes muted-autoplay surprise); (d) *external* (Figma “In Detail” ↗, “View live ↗”) — no viewer.
- **Keyboard:** cards are buttons (Enter/Space native); dialog fully keyboard-operable.

### 7.4 Data schema (`data/services.js`, plain JS)

```js
// One entry per service — the ONLY place service-page content lives.
{
  slug: 'websites',                 // route segment + ?service= value
  title: 'Web Development',         // exact existing titles
  eyebrow: 'Web Development Portfolio', // existing page headings where they differ (Audit §3.3)
  lead: 'Modern, scalable, and SEO-optimized websites for every business need.', // exact
  illustration: { src: '/images/services/web.webp', srcset: '…', alt: '…' },
  included: [],                     // GATE07 — deliverables, when approved (else section hidden)
  tools: [],                        // traceable tech/tools only (§7.5)
  portfolio: [
    { id:'chatbot', title:'Chatbot', category:'AI',
      description:'AI chatbot visualizing oceanographic data with interactive Leaflet maps.',
      thumb:{…}, full:{…},           // image mode
      link:{ label:'View live', href:'https://float-ai.vercel.app' } }, // optional
    // video mode: { media:'video', poster:{…}, video:'<cloudinary mp4>' }
    // external mode: { media:'external', link:{ label:'In Detail', href:'<figma url>' } }
  ]
}
```

`data/projects.js` (home §6.6) references the same project ids as `/websites` portfolio items — one record, two presentations, no drift.

### 7.5 Per-service specification

| Route / H1 | Lead (exact, Audit §3.3) | Portfolio (existing, migrated to data) | Media/viewer | Visual & known fix |
|---|---|---|---|---|
| `/websites` — Web Development | “Modern, scalable, and SEO-optimized websites for every business need.” (page intro variant §3.3) | 3 items: Chatbot (AI, live `float-ai.vercel.app`), Real Estate (Business, live `devinehomz.com`), SaaS Dashboard (SaaS, **no live link — GATE06**) | Image mode (thumb→full); live buttons where present | One optimized master per project (retires 4–5 MB fulls + duplicate root copies, H2). Hero visual: Chatbot screenshot (existing asset). |
| `/mobile-apps` — Mobile App Development | “High-performance Android & iOS apps built with robust architecture.” | 4 items: Real Estate / Ecommerce / Food Delivery / Travel apps → Figma “In Detail” | External mode | **Placeholder descriptions (“Real Estate App .”) must be replaced before launch (GATE08a)** — real one-liners supplied/approved. App screenshots optimized. |
| `/ui-ux` — UI/UX Designing | “Engaging, user-centric interfaces to delight and empower your users.” | ⚠️ Currently **byte-identical data to `/mobile-apps`** (H8) | External mode (post-fix) | **Launch blocked until GATE08b:** Devronic supplies distinct UI/UX artifacts (own Figma files/screenshots/descriptions) **or** approves an explicitly reframed presentation with unique copy/crops. The template builds either way; duplicated data must not ship. |
| `/ai-ml` — AI & ML Solutions | “Transform data into insights with artificial intelligence and learning.” | 4 capability cards (Predictive Analytics/Data Science; Chatbot Integration/NLP; Image Recognition/Computer Vision; Recommendation Engine/Machine Learning) with exact descriptions (§3.3) | Info cards (no modal links — none exist) | **Same image ×4 fixed:** distinct simple SVG capability glyphs per card (implementation-drawn icons, not fake portfolio). Tools strip may name Python/TensorFlow/Django (traceable §3.2) subject to confirmation. |
| `/graphic-design` — Graphic Designing | “Impactful branding, illustrations, and graphics for your visual identity.” | 2 collections: LinkedIn Posts (10 images `1–10.png`), Instagram Posts (13 images: `post1–7`, `post11–16`) | Grid mode + in-viewer paging | All 23 posts optimized to thumbs + on-demand fulls; counts verified against repo at migration (Audit §4.2). |
| `/ai-video` — AI-Generated Videos | “AI powered video content to elevate your marketing campaign.” | 4 items: Product Demo, Social Media Ad, Explainer Video, Virtual Presenter (exact categories/descriptions §3.3) | Video mode (Cloudinary MP4s, Audit §5.4 — preserved URLs, `preload="none"`, poster = existing thumbs) | Posters from existing `Services/` thumbs (optimized); unused `Addrezz.png`/`AtoZ (1).png` not carried over. Captions: none exist — noted as a11y follow-up (GATE09), not invented. |

Tools/capability mappings beyond the table above (e.g. per-service stacks) are **draft-only until confirmed** — the audit evidences stacks only at project/tech-strip level. No service page will claim a technology the audit does not support for it.

---

## 8. Shared content & the contact form

### 8.1 Content migration rule

All live copy in Audit §3.2/§3.3 moves **verbatim** into `data/` first (Phase 1 of implementation, §11.2), including the exact service leads, project descriptions, process steps, contact strings and validation messages. Editorial changes are a separate, approved step — the redesign must never silently rewrite the business’s words, and must never invent the missing ones (testimonials, metrics, legal).

### 8.2 Company facts (single source, `data/company.js`)

Name **Devronic Technologies**; address **Azad Chowk, Sadar, Nagpur, Maharashtra, India**; phone **+91 8530025346**; email **devronic.org@gmail.com**; socials (LinkedIn/GitHub/YouTube/Instagram URLs exactly as Audit §5.4); external proof links (float-ai, devinehomz, WorkLyft, Muqarrib Instagram, 4 Figma files, 4 Cloudinary videos) live in their data records. Used by header/footer/contact/JSON-LD so a fact is typed once.

### 8.3 Contact form — behaviour frozen, defects fixed (fixes H7)

**Preserved:** fields (first/last name, email, phone, service, message), all-required validation, `POST /api/send-email` payload shape, exact success (“✓ Thank you! We'll get back to you within 24 hours.”) and error strings, “Sending…” state, 5 s success display, `EMAIL_*` recipient contract.

**Fixed:**

1. **Real `<label>`s** (+ `autocomplete` tokens: given-name/family-name/email/tel), errors via `aria-describedby` + `role="alert"` summary region.
2. **Service dropdown = the six services + “Other”** (exact service titles from §3.2) — adds the missing Graphic Design/UI-UX/AI-Video, removes the unsupported Cloud Services/Technical Consulting options **unless** Devronic confirms offering them (GATE10). `?service={slug}` preselect maps to these options.
3. **Phone rule:** strip spaces/hyphens/parens, strip leading `+91`/`91`/`0`, then require 10 digits (accepts the format the site itself displays). Payload sends the normalized 10 digits.
4. **Server-side (api/send-email.js):** full validation mirroring client rules, HTML-escaping of interpolated fields, same-origin `Origin` check (replacing wildcard CORS in “effectively single-origin” terms — implementation detail at build time), honeypot field + minimal rate limiting (best-effort per-instance; CAPTCHA only if spam materialises — no new dep), generic error responses. `api/test-env.js` deleted (§4.5). `.env.example` added (`EMAIL_USER`, `EMAIL_PASS`, optional `EMAIL_TO`) + README setup section (fixes M8).
5. Privacy/consent line under the form renders **only if** GATE11 copy exists.

---

## 9. Existing-issues resolution map

Every issue named in the brief (§6 of the assignment) plus the audit’s Critical/High set. *Phase* = implementation phase (§11) that closes it; *Verify* = QA evidence required (§12).

| Issue | Audit ref | Resolution in this blueprint | Phase | Verify |
|---|---|---|---|---|
| Duplicate Projects sections (desktop+mobile, wording drift) | C2, M3 | One `FeaturedProjects` + one `data/projects.js` (§6.6); both legacy implementations deleted | 3 | Single `id="projects"` in DOM; projects visible 360–1440 px incl. 481–600 |
| Duplicate HTML IDs | C2, §5.1 | ID inventory §5.4 enforced per page; viewer ids slug-namespaced | 2–3 | DOM audit: no duplicate ids on any route |
| Broken footer anchors (`about`/`contact` don’t exist; `preventDefault` kills nav) | C1 | Context-aware Router links + `ScrollManager` (§5.4); dead `scrollToSection` deleted | 1 | Footer links work from Home **and** every service page |
| Missing 481–600 px layout | C2, §6.2 | Mobile-first breakpoints (§3.5); single-column base covers 0–639 px by construction | 1–3 | Visual QA at 481, 540, 600 px |
| Unused components | M2 | Disposition table §4.5 — each orphan harvested or deleted with rationale | 2–7 | Import grep clean; build passes; no never-rendered imports (lint gate) |
| Broken asset references (`angular.svg`→`anjular.svg`; space/case paths; favicon `type`) | C4, L2–L3 | Rename to kebab-case (`angular.svg` restored), correct favicon `type="image/png"`, processed `public/images/**` (App. B) | 6 | Asset-link crawl: zero 404s |
| Duplicate Google Fonts imports (×3, 4 families/all weights) | H3 | One Space Grotesk+Inter link, ≤3 weights each (§3.2) | 1 | `index.html` grep = 1 font stylesheet |
| Fake loading screen (~2.4 s gate, hides content from crawlers) | C5 | Loader deleted; content renders immediately; lazy chunks use local skeletons only | 1 | First paint shows real H1; no timer gates `Routes` |
| Excessive JS bundle (1,176 kB single chunk) | H1 | Route `lazy()` + hero-visual isolation + dead-dep removal; budget §10.1 | 3, 6 | Build report: initial route within budget; per-route chunks exist |
| Existing lint failures (233 problems) | M1 | Fix-as-you-migrate per file; shared components get prop validation (Phase 0 chooses `prop-types` for shared `ui/` vs documented JSDoc+rule change — GATE13); exit = lint green on the *whole* repo | 7 | `npm run lint` exits 0 |
| Orphan `/services` route | M4 | Promoted to canonical index (§5.2) | 4 | Header/footer link it; page lists all 6 services |
| `/ui-ux` duplicates `/mobile-apps`; `/ai-ml` one image ×4; placeholder descriptions | H8 | Template + unique-data gates GATE08 (§7.5); launch blocked on duplication | 5 | Data diff: no shared portfolio records between the two routes |
| No h1/landmarks/labels/focus/dialog semantics; generic alts | H5 | Semantic shell, labelled form, dialog-pattern viewer, alt rules (§4, §7.3, §10.5) | 1–6 | Keyboard + screen-reader pass (§12) |
| Conflicting smooth-scroll (CSS + 3× Lenis + GSAP pins) | H4 | Native scroll + `ScrollManager`; Lenis/GSAP retired by default (§3.9, §10.4) | 1, 3 | One scroll behaviour; anchors land correctly on all routes |
| One title/description for 8 routes; no OG/canonical/robots/sitemap/JSON-LD | H6 | `useDocumentMeta` + §5.6 assets (domain GATE02) | 6 | Per-route titles in tab/view-source; validators pass |
| Contact endpoint: wildcard CORS, raw HTML interpolation, no honeypot/rate-limit, phone rejects `+91`, dropdown mismatch | H7 | §8.3 fixes 2–4; `test-env.js` deleted | 5 | Staging form tests (valid/invalid/spam-shape) pass |
| 57 MB unoptimized images; no `srcset`/dimensions/lazy | H2 | Asset pipeline App. B + §10.2 (resize/WebP/srcset/dimensions/lazy/priority) | 6 | `public/` size report; no >400 kB image shipped without justification |
| Logo ×3, purple-vs-blue brand tension | L2, §4.5 | One master (artwork unchanged); palette re-derived from logo blues (§3.1) | 1, 6 | Single logo source in repo; visual QA |
| No legal pages behind footer promises | M5 | Links render only when pages exist (GATE11) (§5.3) | 5–6 | No dead `#privacy`-style links in DOM |
| Dead config/deps (Tailwind unused, `framer-motion`, `ogl`, EmailJS×2, `mathjs`, `clsx`, `tailwind-merge`, `dotenv`) | L1, M2 | Grep-verified removal in cleanup (§4.5/§11.7) | 7 | `npm ls` + import grep clean; build/lint green |

---

## 10. Performance, SEO & accessibility strategy

### 10.1 Code-splitting & loading (fixes H1, C5)

- `React.lazy` per route (6 service pages, About?, Contact); Home + shell = entry chunk. `Suspense` fallback = section-shaped skeleton (never a full-screen timed loader).
- Hero 3D: dynamic import post-LCP/idle, home-only; static SVG poster is the LCP-safe paint (§6.2).
- **Budgets (targets, measured at Phase 6/8 — not guarantees):** initial-route JS ≤ 250 kB gzip (from 354 kB today) excluding the lazy hero chunk; hero chunk reported separately with a go/no-go checkpoint; CSS ≤ current 9.65 kB gzip for the entry route, route CSS split by Vite. ManualChunks/vendor splitting only if the build report shows a win — no speculative config.
- Remove the fake loader ⇒ crawlers/users see content on first render (also an SEO fix, H6).

### 10.2 Images & media (fixes H2)

- Pipeline (offline/processing step in Phase 6, assets committed processed): resize masters to max needed widths, WebP (JPEG fallback where sensible), `srcset` 480/768/1024/1440 w/ `sizes` per placement, explicit `width`/`height` (CLS), `loading="lazy" decoding="async"` below fold, `fetchpriority="high"` only for the hero poster/LCP candidate.
- One master per screenshot/logo (App. B); the 4–5 MB modal PNGs become responsive derivatives; team `a.png` (6.5 MB) becomes ≤1024 px WebP thumbs.
- Videos stay Cloudinary-hosted (preserved URLs) with `preload="none"` + poster; nothing auto-downloads.

### 10.3 Fonts (fixes H3)

Single link per §3.2 (2 families × ≤3 weights, `display=swap`, preconnects). No weights beyond those used. Self-hosting/revisit only if field data demands it.

### 10.4 Animation & scroll subsystem (fixes H4)

Default target: **native scroll + CSS `scroll-behavior` (reduced-motion-gated) + `Reveal` (IntersectionObserver)**. GSAP ScrollTrigger pinning, triple Lenis, LiquidEther, and SplitText leave the new home. `motion` is kept only if the §6.2 trait-row treatment needs it (expectation: CSS suffices → remove). `three` kept only for the isolated hero enhancement. Each kept library must pass: (a) visible user value, (b) within §10.1 budget, (c) reduced-motion fallback. Measured at the Phase 3 checkpoint; failures drop the library, not the budget.

### 10.5 Accessibility baseline (fixes H5) — build-time rules, QA-verified §12

Semantic landmarks (`header/main/footer/nav`), one H1/page, ordered headings; skip link; `:focus-visible` rings everywhere; hamburger/cards/viewer as real buttons/links with dialog pattern + Escape + focus management; labelled form with described errors; meaningful alts (people’s names, project titles, tech names — decorative `alt=""` only where truly decorative); 44 px targets; contrast-checked tokens (§3.1 QA note); global `prefers-reduced-motion` (§3.9); caption note for video (GATE09 — no captions invented).

### 10.6 SEO baseline (fixes H6)

Per §5.6: per-route title/description/canonical/OG, `robots.txt`, `sitemap.xml` (launched canonical routes only), Organization JSON-LD from `company.js` facts, semantic headings, real copy in first render (no loader gate), fixed asset URLs (no spaces/case chaos), no dead `#` links for crawlers to chase.

### 10.7 Contact-path hardening (fixes H7)

Per §8.3.4. Env contract documented in `.env.example`; local/dev setup needs no repo archaeology (M8).

---

## 11. Implementation sequence (post-approval)

> Each phase ends at a checkpoint. **No phase deletes a legacy file until its replacement passes that phase’s exit criteria.** Work proceeds on a feature branch with Vercel preview deploys per phase; `main` stays deployable until cutover (§11.8).

### 11.0 Phase 0 — Decisions & content freeze (blocks launch items, not all coding)

Answer §13 gates (domain GATE02, logo handling GATE01, team GATE03, About copy GATE04, SaaS link GATE06, deliverables GATE07, UiUx/mobile distinct content GATE08, legal GATE11, dropdown GATE10, lint approach GATE13). Freeze `data/` transcriptions from Audit §3. **Exit:** gates answered or explicitly deferred with their dependent sections marked “omit if missing”.

### 11.1 Phase 1 — Foundations

`tokens.css`/`base.css`, `index.html` (single font link, favicon type fix, meta shell), `Header`/`Footer` (context-aware links, accessible menu), `ScrollManager` + hash aliases, `App.jsx` shell with lazy routes + 404, **loader deleted**, `useDocumentMeta` stub. *Exit:* all 8 routes render in new chrome; footer/nav work from every route; lint clean on touched files; no duplicate ids.

### 11.2 Phase 2 — Data layer

`data/company|services|projects|process|techStack|navigation.js` transcribed verbatim (§8.1); `team|collaborators.js` transcribed but **unrendered** pending GATE03. *Exit:* every Audit §3 string present exactly once in `data/` (grep-verified); no service/project copy left in legacy JSX.

### 11.3 Phase 3 — Home page

Sections §6.2–§6.10 in order (hero+visual checkpoint §6.2 budget decision included). Single `FeaturedProjects`; process grid; tech strip; conditional team block. *Exit:* home complete at 360/481/600/768/1024/1440; projects visible everywhere; reduced-motion verified; bundle report reviewed (library keep/remove decisions recorded).

### 11.4 Phase 4 — Services index + service template

`ServicesIndex` (§5.2); `ServicePage` shell + `PortfolioGrid`/`PortfolioViewer` (§7.2–7.3); migrate `/websites` end-to-end as the template proof. *Exit:* websites page matches spec; viewer passes keyboard/Escape/focus tests; modal images optimized derivatives only.

### 11.5 Phase 5 — Remaining service pages + contact

Migrate `mobile-apps`, `ai-ml` (glyph fix), `graphic-design` (grid mode), `ai-video` (video mode), `ui-ux` (**only with GATE08b content**); extract `ContactForm` (§8.3), build `/contact`, home contact section, service CTAs with preselect; harden `api/send-email.js`, delete `api/test-env.js`, add `.env.example`; About page iff GATE04. *Exit:* all routes live on preview; form staging tests pass; no duplicated portfolio data between routes.

### 11.6 Phase 6 — Assets, SEO, metadata

Appendix B pipeline (rename/compress/WebP/srcset/dimensions), favicon/OG image from retained artwork, `robots.txt`/`sitemap.xml`, per-route meta + JSON-LD. *Exit:* asset crawl zero-404; `public/` size within §10.2 expectations; titles/meta verified per route.

### 11.7 Phase 7 — Hygiene & lint zero

Delete legacy folders/orphans/deps per §4.5 after grep-zero proof; fix remaining lint to **exit 0 repo-wide** (233 → 0, no blanket disables — GATE13 approach governs prop-types); real README (setup/env/deploy), package name/version corrected. *Exit:* `npm run lint` green, `npm run build` green, import-graph shows no dead modules.

### 11.8 Phase 8 — QA, cutover, rollback

Full §12 matrix on the preview deploy; Lighthouse + bundle reports recorded against §10 budgets; link/asset crawls; form end-to-end in staging mailbox; deep-link refresh test per route on Vercel. **Cutover:** merge → production; monitor form submissions + 404s. **Redirects:** only if asset renames need them (§5.1) — added to `vercel.json` at this point, never assumed earlier. **Rollback:** previous `main` commit redeploy (Vercel instant rollback); no data migration exists to unwind (stateless SPA + mail function), except env contract which is unchanged.

---

## 12. QA & acceptance checklist (Phase 8 gate)

**Responsive/visual:** 360, 390, **481, 540, 600**, 768, 1024, 1280, 1440 px — every route; projects/team/services/process visible and legible at all widths; no horizontal overflow; header offset correct for anchor jumps.

**Functional:** all routes direct-load/refresh on Vercel; internal nav = client-side (no full reloads); footer/header links from Home and subpages (hash + route); `/#services`, `/#aboutus`, `/#contactus` legacy aliases scroll correctly; 404 for unknown paths; logo → Home.

**Accessibility:** full keyboard walk (nav, menu, rows, cards, viewer open/Escape/trap/return, form); visible focus everywhere; screen-reader spot-check (landmarks, H1, labels, dialog name); `prefers-reduced-motion` emulation (no smooth scroll, static hero, paused marquee, instant reveals); contrast spot-checks incl. `--text-muted` on `--bg-subtle`.

**Performance:** build report vs §10.1 budgets; image `srcset`/dimensions present; hero poster is LCP paint (no WebGL-blocking); fonts = 1 stylesheet; Lighthouse recorded (targets set from preview baseline, regressions = blockers).

**Content integrity:** `data/` strings diffed against Audit §3 (verbatim where promised); zero invented stats/testimonials/clients; external links inventory (§5.4) re-verified incl. Figma/Cloudinary/live sites; `tel:`/`mailto:` correct.

**Forms/backend:** valid submit → mail received with correct fields; invalid phone/email/service/message → inline errors, no request; `+91`-formatted phone accepted; honeypot shape rejected server-side; test on staging env vars only (never prod mailbox spam).

**SEO:** per-route title/description/canonical; OG preview; robots/sitemap contents; JSON-LD valid; 404 `noindex`; single H1 per page; no duplicate ids.

---

## 13. Open decisions & client inputs required

| Gate | Needed from Devronic | Blocks |
|---|---|---|
| **GATE01** | Confirm logo handling: display uncropped (proposed) vs current circular crop; supply highest-quality original logo file if one exists beyond the 141 KB `devlogo.png` (artwork unchanged either way) | Header/footer/logo assets |
| **GATE02** | Production domain (apex vs www) for canonical/OG/sitemap/JSON-LD absolute URLs | Phase 6 SEO assets |
| **GATE03** | Confirm Team (6) + Collaborators (2) names/roles/photos/LinkedIn/links are current & approved to publish — or retire them | §6.7 section |
| **GATE04** | Approve edited About-page copy (built from Audit §3.2 + §3.4 orphan text) and Mission/Vision/Values if any — or keep Home-only About | `/about` route |
| **GATE05** | Testimonials: supply verified, consented quotes (or confirm omission) | §6.9 slot |
| **GATE06** | SaaS Dashboard live URL (if any); confirm other live links still correct | Projects/websites buttons |
| **GATE07** | Per-service “what’s included” deliverables + any tools/stack claims per service (or confirm sections omitted) | §7.2 step 3/5 per page |
| **GATE08** | (a) Real descriptions for the 4 mobile-app items; (b) **distinct UI/UX portfolio content** (or approved reframing) — `/ui-ux` cannot launch as a `/mobile-apps` clone; confirm Figma links may remain public | Mobile/UiUx pages |
| **GATE09** | AI-video captions/transcripts availability (optional a11y follow-up) | §7.3 video mode enhancement |
| **GATE10** | Confirm contact dropdown = 6 services + Other (removing Cloud Services/Technical Consulting), or confirm those are real offers | §8.3 form |
| **GATE11** | Privacy/Terms/Cookie copy (or confirm links omitted at launch) + form consent wording | Footer legal links (§5.3) |
| **GATE12** | Careers: future-phase inputs listed in §5.3 (not required for this redesign — recorded so the deferral is explicit) | Future `/careers` |
| **GATE13** | Lint approach for `react/prop-types` (233-problem cleanup): add `prop-types` for shared components (recommended) vs JSDoc + rule adjustment | Phase 7 exit |
| — | Confirm mail recipient mailbox + that Gmail/Nodemailer stays (contract preserved §8.3); provide staging test mailbox | Phase 5/8 form tests |
| — | Approve proposed new copy flagged **[Proposed]** (hero headline/lead, section H2s, CTA band reuse) | Phase 3 copy freeze |
| — | Confirm services-row vs card presentation for §6.4 | Phase 3 build |

---

## Appendix A — Route ↔ component/data map

| Route | Page component | Data | Key components |
|---|---|---|---|
| `/` | `pages/Home.jsx` | all `data/*` | Hero, AboutPreview, ServicesPreview, WhyDevronic, FeaturedProjects, TeamAndCollaborators?, Process, ContactSection |
| `/services` | `pages/ServicesIndex.jsx` | `services.js` | ServiceHero-variant, service entries (compact) |
| `/websites` … `/ai-video` | `pages/service/*.jsx` → `ServicePage` | `services.js[slug]` (+`projects.js` overlap on websites) | ServiceHero, PortfolioGrid/Viewer, Capabilities?, ServiceCtaBand, RelatedServices |
| `/about` (if GATE04) | `pages/About.jsx` | `company.js`, team/collab?, process | AboutHero, Mission block (approved copy only), TeamAndCollaborators? |
| `/contact` | `pages/ContactPage.jsx` | `company.js`, `services.js` (options) | ContactInfo, ContactForm |
| `/*` | `pages/NotFound.jsx` | `navigation.js` | — |

## Appendix B — Asset disposition (from Audit §4; executed Phase 6)

**Keep + optimize/rename (kebab-case, processed):** logo master (one file; favicon derived — artwork unchanged) · 6 service illustrations · 3 project screenshots (one master each: `saas`, `float`, `real` incl. portfolio fulls as derivatives) · 4 app screenshots · 23 graphic-design posts · team photos (6, if GATE03) · collaborator images (2, if GATE03) · `how we work` photos (5) · tech SVGs **13 used + `angular.svg` fixed from `anjular.svg`**.

**Retire after Phase 0 confirmation (unused today):** `Services/Addrezz.png`, `Services/AtoZ (1).png`, `services portfolio/website/float2.png`, `team/ar.png` (superseded by `ar.webp`), duplicate `src/assets/devlogo.png`, `technologies/flask.svg` (unless Flask joins the named stack via GATE07), dead Unsplash data, orphan `ContactForm.css`/`App.css`.

**Processing rules:** masters resized to max display width, WebP derivatives + `srcset`, explicit dimensions, lazy below fold; paths lower-case hyphenated, no spaces (`how-we-work/`, `services-portfolio/` → consolidated `images/...`); keep a mapping table old→new path in the PR for the Phase 8 redirect decision.

---

## Approval

This blueprint is the complete Phase 1 deliverable. **No implementation begins until Devronic approves this document and answers (or explicitly defers) the §13 gates.**

*End of blueprint — awaiting approval.*
