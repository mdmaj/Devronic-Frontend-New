# Devronic Technologies — Website Audit

**Repository:** `Devronic-Frontend` (https://github.com/devronic-tech/Devronic-Frontend.git)
**Branch audited:** `main` · **HEAD:** `c6f2b8a Update App.jsx`
**Audit date:** 30 December 2026
**Scope:** Full static inspection of the existing frontend codebase — architecture, routes, content (exact wording), assets, functionality, responsiveness, performance, accessibility, SEO. No redesign implemented, no source file modified, no dependency installed/upgraded/deleted. This document is the only file added.

---

## Verdict snapshot

| Area | Finding |
|---|---|
| Stack | React 18.2 + Vite 5 + JavaScript/JSX + React Router DOM 7, plain per-component CSS (Tailwind 4 is installed and configured via PostCSS but **not actually used** — no directives/config/utility classes). Deployed as a client-only SPA on Vercel with one serverless mail function. |
| Site size | 8 routes (home + `/services` + 6 service-portfolio pages). Home is one long scrolling page: Hero → About → Services → Projects (×2 implementations) → How We Work → Tech Stack → Contact → Footer. |
| Live content | Hero, About paragraph, 6 services, 3 projects, 4 process steps, tech logos, contact form. **No testimonials, no industries section, no standalone Mission/Vision, no stats, no blog, no legal pages.** |
| Hidden content | A complete Team (6 people) and Collaborators (2 entries) sections **exist in code but are imported and never rendered** — visitors never see them. Same for the long About/Mission text in an orphan component. |
| Assets | 80 files in `public/` totalling **57 MB** (unoptimized PNG/JPG, several 1–6.5 MB each), plus a duplicate logo in `src/assets`. 7 files unused, 1 referenced file missing (`angular.svg` — the actual file is misspelled `anjular.svg`). |
| Performance | Production build (verified): single JS chunk **1,176.67 kB (gzip 354 kB)**, CSS 50.38 kB — no code-splitting. Google Fonts stylesheet is included **3 times identically**. A full-screen WebGL fluid simulation (`three`) runs site-wide. Multiple competing Lenis smooth-scroll instances. |
| Health | `npm run lint` **fails: 233 problems (230 errors, 3 warnings)**. Build succeeds. No tests, no CI config, no `.env.example`, default Vite README. |

---

## 1. Technology stack

### 1.1 Stack summary

| Layer | Technology (version from `package.json`) | Notes |
|---|---|---|
| Framework | **React 18.2.0** (`react`, `react-dom`) | Function components + hooks only. No TypeScript compilation ( `@types/react` present in devDeps but no `tsconfig`, all files are `.jsx`/`.js`). |
| Build tool / bundler | **Vite 5.1.4** with `@vitejs/plugin-react` 4.2.1 (Babel) | `vite.config.js`: dev server host `true`, port 3000 `strictPort`, CORS on, `allowedHosts` includes localhost, ngrok, vercel, netlify patterns. No build optimizations configured (no manual chunks, no compression). |
| Language | JavaScript (ES modules, `"type": "module"`), JSX | — |
| Routing | `react-router-dom` **7.6.2**, `BrowserRouter` | Client-side only; Vercel SPA rewrite fallback (see §1.3/§5.2). No data loaders, no nested routes, no 404 route. |
| Styling | **Plain CSS**, one co-located `.css` file per component (32 CSS files under `src`), plus `src/index.css` | Tailwind CSS 4.1.10 + `@tailwindcss/postcss` + `autoprefixer` are installed and `postcss.config.cjs` registers them, but **`@tailwind`/`@import "tailwindcss"` appears nowhere, there is no `tailwind.config.js`, and no Tailwind utility classes are used** (a few stray class strings like `text-2xl` exist but do nothing). Effectively dead configuration. |
| Animation (scroll) | **GSAP 3.13.0** + `gsap/ScrollTrigger` + `@gsap/react` 2.1.2 + `gsap/SplitText` (used in `ActualSplit.jsx`) | Pinning, scrubbed horizontal scroll, container animations. |
| Animation (text/UI) | **`motion` 12.18.1** (imported as `motion/react`) | `framer-motion` 12.18.1 is also installed but **never imported** — the successor package `motion` is what the code uses. |
| Smooth scroll | **Lenis 1.3.13** | Instantiated independently in at least 4 places (ScrollStack, HowWeWork, mobile Projects) — often simultaneously on the same page (see §8). |
| WebGL background | **three 0.181.0** (`LiquidEther.jsx`, 1,204 lines) | Full-screen fixed fluid/ether canvas behind the whole site. `ogl` 1.0.11 is installed but **never imported**. |
| Icons | `react-icons` 5.5.0 | Imported in `Tech.jsx` (`SiReact`, `SiNextdotjs`, `SiTypescript`, `SiTailwindcss`) but **all four are unused** — the tech stack actually renders image logos. All other icons are hand-written inline SVG. |
| Utilities | `mathjs` 15 (used only for `pow`/`round` in `GradualBlur.jsx`), `clsx`, `tailwind-merge` (both **never imported**) | — |
| Fonts | Google Fonts via `<link>` in `index.html`: **Baloo Bhai 2, Poppins, Roboto Condensed, Roboto** | The identical stylesheet link is pasted **3 times** (lines 8–21). Only Baloo Bhai 2, Poppins and Roboto are referenced in CSS; Roboto Condensed is loaded but never used. All weights/styles are requested (Poppins 100–900 + italics), far more than used. |
| Backend (functions) | Vercel serverless functions in `api/` (Node, ESM/CJS mixed): `send-email.js` (**nodemailer** 7.0.11, Gmail transport), `test-env.js` | Only used by the contact form. Env vars: `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO` (see §5.3). No `.env.example` exists. |
| Lint | ESLint 8.56 legacy `.eslintrc.cjs` (`eslint:recommended`, `react`, `react-hooks`, `react-refresh`) | Currently failing — 233 problems (§8, Appendix B). |
| Deployment | **Vercel** (`vercel.json`: SPA rewrite `/(.*) → /index.html`, function `maxDuration: 10` for `api/**`) | — |
| Tests / CI | **None** | No test files, no test runner in `package.json`, no CI workflow found in the repo. |
| Package manager | npm (`package-lock.json` present) | Scripts: `dev`, `build`, `lint`, `preview` only. Package name is still the Vite default `"frontend"`, version `0.0.0`, `private: true`. `README.md` is the unmodified Vite template. |

### 1.2 Application entry point and runtime flow

```
index.html  (fonts ×3, favicon /devlogo.png, meta description, <title>Devronic</title>)
  └─ /src/main.jsx
       └─ <React.StrictMode>
            └─ <ScrollProvider>          src/assets/config/ScrollProvider.jsx (context: contactSectionRef + scrollToContact)
                 └─ <App/>               src/App.jsx
                      ├─ <BrowserRouter>
                      ├─ Loader gate     (fake ~2.4 s progress loader, see below)
                      ├─ after load:
                      │    ├─ <LiquidEther/>  fixed full-screen WebGL canvas (colors #5227FF / #a09eff / #B19EEF)
                      │    ├─ <GlassHeaderNavbar/>
                      │    ├─ <Routes> … 8 routes (§2)
                      │    ├─ <ContactForm/>  (LandingContact) — rendered on EVERY route
                      │    └─ <Footer/>         — rendered on EVERY route
```

Notable entry behaviour:

- **Fake loader first.** `App.jsx` shows `<Loader/>` until `handleLoaded` fires: progress increments by 2 every 30 ms to 100 (≈1.5 s), then +400 ms, then +500 ms in `App.jsx` — roughly **2.4 seconds of artificial loading** before any content, unrelated to real asset loading. An empty `window.load` listener in `App.jsx` (lines 32–36) does nothing. The loader shows the word “Devronic” split-animated plus a percentage bar. There is no skip and no `prefers-reduced-motion` handling.
- `ScrollProvider`/`useScroll` is wired in `main.jsx` but **no component actually consumes `useScroll`**; scrolling is done with plain anchor `href="#…"` and `element.scrollIntoView` in the Footer. The provider's offset calculation is computed and then discarded (commented-out code, unused variable flagged by lint).
- Global CSS is only `src/index.css` (24 lines: black body `margin-bottom: 4rem`, `scroll-behavior: smooth`, `.info` paragraph style, one 720 px breakpoint). `src/App.css` exists but is **empty (0 bytes) and never imported**.

### 1.3 Folder structure (complete, excluding `node_modules` and `.git`)

```
Devronic-Frontend/
├── index.html                  # SPA shell, fonts, favicon, meta description
├── package.json / package-lock.json
├── vite.config.js              # react plugin; dev server port 3000, allowedHosts
├── postcss.config.cjs          # @tailwindcss/postcss + autoprefixer (tailwind never actually applied)
├── vercel.json                 # SPA rewrite + api/** maxDuration 10
├── .eslintrc.cjs
├── .gitignore                  # node_modules, dist, .env, editor files
├── README.md                   # unmodified Vite template
├── api/
│   ├── send-email.js           # POST contact form → Nodemailer/Gmail (ESM)
│   └── test-env.js             # GET debug endpoint leaking env-var presence (CJS)
├── public/                     # 80 asset files, 57 MB — see §4
│   ├── devlogo.png  rem.png  float.png  real.png  saas.png
│   ├── Services/               # 12 service illustrations + 3 portfolio thumbs
│   ├── services portfolio/
│   │   ├── app/                # 4 app screenshots
│   │   ├── graphic/            # 23 social-media post images
│   │   └── website/            # 7 website screenshots
│   ├── team/                   # 7 team photos
│   ├── colaborator/            # 2 collaborator images (sic: folder spelled "colaborator")
│   ├── how we work/            # 5 process photos (folder name contains spaces)
│   └── technologies/           # 15 tech logos (svg/png)
└── src/
    ├── main.jsx                # ReactDOM root + ScrollProvider
    ├── App.jsx                 # Router, Loader gate, LiquidEther, Navbar, Routes, Contact, Footer
    ├── App.css                 # EMPTY, orphaned
    ├── index.css               # global base styles + shared .info style
    ├── assets/
    │   ├── devlogo.png         # duplicate logo (83 KB), never imported
    │   └── config/ScrollProvider.jsx
    ├── components/
    │   └── ContactForm.css     # ORPHAN — 305-line stylesheet for a form component that does not exist here
    ├── comet/                  # (legacy/project folder name; contains most of the site)
    │   ├── component/
    │   │   ├── Navbar/         # Navbar.jsx/.css — fixed glass pill nav + hamburger
    │   │   ├── Hero/           # Hero.jsx/.css/.mobile.css
    │   │   ├── Footer/         # Footer.jsx/.css
    │   │   ├── LandingContact/ # LandingContact.jsx/.css — the live contact form
    │   │   ├── Loader/         # Loader.jsx/.css
    │   │   ├── LiquidEther/    # LiquidEther.jsx (1,204 lines, three.js)/.css
    │   │   ├── GradualBlur.jsx/.css
    │   │   ├── Projects/
    │   │   │   ├── Projects.jsx/.css        # desktop stacked-cards projects
    │   │   │   ├── SingleProject.jsx        # ScrollStack + ScrollStackItem (Lenis, 411 lines)
    │   │   │   └── mobile/mobile.jsx/.css   # horizontal-scroll projects variant
    │   │   └── Text Animations/
    │   │       ├── GradientText.jsx/.css    # section headings (used everywhere)
    │   │       ├── TextReveal.jsx/.css      # About Us scroll-reveal (id="aboutus")
    │   │       ├── RotatingText.jsx/.css    # hero rotating word
    │   │       ├── SplitText.jsx            # actually exports BlurText (motion)
    │   │       ├── BlurText.jsx             # duplicate of SplitText.jsx contents, unused
    │   │       ├── ActualSplit.jsx          # real GSAP SplitText (Loader)
    │   │       ├── TypeText.jsx/.css        # typing effect (imported, never used)
    │   │       └── ShinyText.jsx/.css       # unused
    │   ├── Services/           # Services.jsx/.css/.mobile.css + CometCard.jsx/.css (3D-tilt card)
    │   ├── How We Work/        # HowWeWork.jsx + component.css (horizontal GSAP scroll)
    │   ├── Technologies/       # Tech.jsx (section) + Technologies.jsx (LogoLoop marquee) + tech.css
    │   ├── About us/           # About.jsx/.css — ORPHAN, never imported/routed
    │   ├── Team/               # Team.jsx/.css — imported in App.jsx, NEVER rendered
    │   └── Collaborator/       # main.jsx (section, imported, never rendered)
    │                           # colaborator.jsx (TiltedCard, ORPHAN — never imported)
    └── services pages/         # 6 portfolio pages, each JSX + own CSS (notably duplicated)
        ├── Websites.jsx/.css
        ├── MobileApps.jsx/.css
        ├── AiMl.jsx/.css
        ├── GraphicDesign.jsx/.css
        ├── UiUx.jsx/.css
        └── AiVideo.jsx/.css
```

### 1.4 Component system inventory

**Reusable / shared components**

| Component | File | Used by | Purpose |
|---|---|---|---|
| `GradientText` | `comet/component/Text Animations/GradientText.jsx` | Every section heading (15 imports) | Animated purple→white gradient heading. The de-facto design-system heading. |
| `TextReveal` | `…/TextReveal.jsx` | Home About section (+ orphan About) | Sticky About block; words fade in with scroll progress. Hard-coded heading/sub/image inside. |
| `RotatingText` | `…/RotatingText.jsx` | Hero | Cycles Design/Develop/Deploy/Disrupt with spring animation (motion). |
| `BlurText` (via `SplitText.jsx`) | `…/SplitText.jsx` | Hero subtitle | Word-by-word blur-in (motion + IntersectionObserver). Note: `BlurText.jsx` is a byte-similar duplicate that is **not** imported anywhere; Hero imports `BlurText` *from the SplitText file*. |
| `ActualSplit` (GSAP SplitText) | `…/ActualSplit.jsx` | Loader only | Char-split “Devronic” loader text (gsap/SplitText + ScrollTrigger). |
| `CometCard` | `comet/Services/CometCard.jsx` | Services grid | Mouse-move 3D tilt + glare card wrapper. |
| `ScrollStack` / `ScrollStackItem` | `…/Projects/SingleProject.jsx` | Desktop Projects | Lenis-driven stacking cards with GSAP. |
| `LogoLoop` | `comet/Technologies/Technologies.jsx` | Tech Stack | Infinite marquee of tech logos (pause/scale on hover, fade-out edges). |
| `GradualBlur` | `comet/component/GradualBlur.jsx` | Home (bottom of hero) | Backdrop-blur gradient strip; pulls in `mathjs` for trivial maths. |
| `LiquidEther` | `…/LiquidEther/LiquidEther.jsx` | App (site-wide background) | Three.js fluid-ether WebGL canvas, fixed, pointer-interactive on desktop. |
| `Loader` | `…/Loader/Loader.jsx` | App entry gate | Fake progress loader. |

**Layout system.** There is **no shared layout component** and no design-token system. `App.jsx` assembles everything imperatively: Navbar and LiquidEther above `<Routes>`, ContactForm and Footer below it, so they appear on all routes. Each section/page is self-contained JSX + its own CSS file with hard-coded colours/fonts/sizes (many `!important` overrides — 100+ occurrences across CSS). Section heading pattern is repeated manually everywhere: `<GradientText colors={["#7057dc","#7057dc","#ffffffff","#7057dc","#7057dc"]}>` + `<p className="info">…</p>`. The six service pages each re-implement the same portfolio grid/modal with copy-pasted CSS (class names prefixed per page; `AiMl.css` and `UiUx.css` are equivalent modulo class names, and `MobileApps.jsx`/`UiUx.jsx` share identical data — see §2/§3.3).

**Page-level components (sections, home):** `GlassHeroSection` (Hero), `Services`, `Projects` + `MobileProjectScroll`, `HowWeWork`, `Technologies` (Tech), inline About (`TextReveal` with copy in `App.jsx`), `LandingContact`, `Footer`.

**Orphaned / dead code (never rendered):**

- `comet/About us/About.jsx` (+`About.css`) — never imported. Contains the only long-form About/Mission copy in the repo (unused variable `aboutUsText`) and duplicates the live About paragraph.
- `comet/Collaborator/colaborator.jsx` (`TiltedCard`, motion-based) — never imported.
- `comet/Team/Team.jsx` and `comet/Collaborator/main.jsx` — **imported in `App.jsx` (lines 16–17) but never used in JSX** (lint: `no-unused-vars`). Their content (§3.4) is invisible to visitors.
- `Text Animations/BlurText.jsx` (duplicate), `ShinyText.jsx`, `TypeText.jsx` (imported by HowWeWork, never rendered) — effectively dead.
- `src/components/ContactForm.css` — stylesheet with no component.
- `src/App.css` (empty), `src/assets/devlogo.png` (never imported).

---

## 2. Existing routes and pages

Routing is defined in `src/App.jsx` with `BrowserRouter`. There are **8 routes and no 404/catch-all route** — any unknown path renders only Navbar + Contact + Footer with an empty main area.

| # | Route | Component | Reached from | Purpose / structure |
|---|---|---|---|---|
| 1 | `/` | Inline composition in `App.jsx` | Logo-less navbar (home anchors), Footer “Home” | **Home page.** Single scrolling page: Hero → GradualBlur → About (`TextReveal`) → Services → Projects (desktop `Projects` **and** `MobileProjectScroll` both mounted, CSS toggles which is visible) → How We Work → Tech Stack. Then global Contact + Footer. |
| 2 | `/services` | `Services` | **Nothing links here** (footer/nav use `#services` anchor instead) | Orphan route rendering only the Services section (6 cards) alone between Navbar and Contact/Footer. |
| 3 | `/websites` | `Websites` (`services pages/Websites.jsx`) | Services card “Web Development → Explore” (plain `<a href>`, full reload) | **Web Development Portfolio.** Heading + 3 portfolio cards with modal (full-size image, description, “View Live” button). |
| 4 | `/mobile-apps` | `MobileApps` | Services card “Mobile App Development” | **Mobile App Development** portfolio. 4 cards (Real Estate, Ecommerce, Food Delivery, Travel) each linking out to Figma (“In Detail”). No modal. |
| 5 | `/ai-ml` | `AiMl` | Services card “AI & ML Solutions” | **AI & ML Solutions.** 4 generic capability cards, all using the same illustration, modal with one-line description. |
| 6 | `/graphic-design` | `GraphicDesign` | Services card “Graphic Designing” | **Graphic Designing.** 2 cards (LinkedIn Posts, Instagram Posts); modal shows a grid of 10 / 13 post images. |
| 7 | `/ui-ux` | `UiUx` | Services card “UI/UX Designing” | **UI/UX Designing.** Heading differs from `/mobile-apps`, but the 4 cards, images and Figma links are **identical copy-paste data**. |
| 8 | `/ai-video` | `AiVideo` | Services card “AI-Generated Videos” | **AI-Generated Videos.** 4 cards; modal plays an externally-hosted (Cloudinary) MP4 with `autoPlay` + controls. |

**Shared chrome on every route:** `LiquidEther` animated background, `GlassHeaderNavbar`, contact form (`#contactus`), `Footer`. There is no per-route `<title>`/meta update — every page ships the single `<title>Devronic</title>` and one meta description.

**Home page structure in detail** (`App.jsx` lines 65–95):

1. `GlassHeroSection` — rotating word + “That’s What We Do.” + welcome sentence + 2 CTAs (`#contactus`, `#services`).
2. `GradualBlur` (bottom, 6 rem).
3. `TextReveal` (About Us, `id="aboutus"`) — sticky heading, sub-line, about image with “We Build Future-Ready Software” popup, scroll-revealed paragraph (copy lives in `App.jsx`).
4. `Services` (`id="services"`) — 6 tilt cards linking to the 6 service pages.
5. `Projects` (`id="projects"`, desktop stacked cards, GSAP-pinned) **and** `MobileProjectScroll` (also `id="projects"`, horizontal scroll; CSS shows one or the other — with a dead zone, §6.2).
6. `HowWeWork` — pinned horizontal 4-step process.
7. `Technologies` — “Our Tech Stack” logo marquee.
8. *(Not rendered despite imports: `Team`, `Collaborators`.)*
9. Global: `LandingContact` (`id="contactus"`) → `Footer`.

**Navigation / header / footer**

- **Navbar** (`comet/component/Navbar/Navbar.jsx`, component named `GlassNavbar`, imported as `GlassHeaderNavbar`): fixed-above glass pill (absolute, 72 vw, max 1100 px). Left: logo image `/rem.png` + wordmark “Devronic” (not a link). Right on home: `Services` → `#services`, `Projects` → `#projects`, `About Us` → `#aboutus`, `Contact Us` → `#contactus` (plain anchors). On any non-home route the right side collapses to a single `Home` router link. Mobile ≤768 px: hamburger (3 spans → X) toggling a dropdown panel; hamburger is a `<div onClick>` with no button semantics/`aria-expanded`.
- **Footer** (`comet/component/Footer/Footer.jsx`): 4 columns — Company info (logo `rem.png` relative path, blurb, social icons), Quick Links (Home / About Us / Services / Projects / Contact), Services (5 items, all pointing at `#services`), Get In Touch (address, phone, email). Bottom bar: `© {year} Devronic Technologies. All rights reserved.` + Privacy Policy `#privacy` · Terms of Service `#terms` · Cookie Policy `#cookies` (all dead anchors — no such pages/ids). Footer smooth-scrolls via `scrollIntoView` but targets ids `about` and `contact` that **do not exist** (real ids: `aboutus`, `contactus`) — two of five quick links are broken (§5.1).

---

## 3. Complete content inventory

Exact existing wording is preserved below. **[Live]** = rendered today. **[Hidden]** = in code but never rendered.

### 3.1 Company information (single source of truth wherever it appears)

| Field | Exact value | Where |
|---|---|---|
| Company name | `Devronic` / `Devronic Technologies` | Navbar, Footer, title, About |
| Tagline (meta description, `index.html`) | “Devronic delivers cutting-edge technology solutions to empower your business for the future.” | `<meta name="description">` |
| Address [Live] | “Azad Chowk, Sadar, Nagpur, Maharashtra, India” | Footer “Get In Touch”, Contact section |
| Phone [Live] | “+91 8530025346” | Footer, Contact section |
| Email [Live] | “devronic.org@gmail.com” | Footer, Contact section |
| Copyright [Live] | “© {currentYear} Devronic Technologies. All rights reserved.” | Footer bottom |

No founded year, registration number, GST, team size, client count, location map, or working hours appear anywhere.

### 3.2 Home page content [Live], in order

**Hero**
- Rotating words: `Design` · `Develop` · `Deploy` · `Disrupt`, followed by `— That’s What We Do.`
- Subtitle: “Welcome to Devronic, where visionary technology meets unparalleled creativity—let’s explore how we’re shaping the next generation of digital solutions together.”
- CTAs: “Book a free Consultant” → `#contactus`; “Explore Our Services” → `#services`
- (Commented-out former headline in code, not visible: “Unleash Potential. Drive Innovation. Create Tomorrow.”)

**About Us** (`App.jsx` inline copy into `TextReveal`; heading inside `TextReveal.jsx`)
- Heading: “About Us”
- Sub-line: “Pioneering digital transformation with innovative solutions that drive measurable business growth”
- Image caption popup: “We Build Future-Ready Software”
- Body (exact): “Devronic Technologies is dedicated to transforming ideas into intelligent software solutions that drive innovation and real-world impact for businesses worldwide. Specializing in advanced IT and AI-driven solutions, Devronic empowers organizations to unlock their full potential through practical, technology-driven strategies tailored for the digital age.”

**Services** (`id="services"`)
- Heading: “Our Services” · Intro: “Comprehensive digital solutions engineered to transform your vision into reality”
- Cards (title / text / link — exact):
  1. **Web Development** — “Modern, scalable, and SEO-optimized websites for every business need.” → `/websites`
  2. **Mobile App Development** — “High-performance Android & iOS apps built with robust architecture.” → `/mobile-apps`
  3. **AI & ML Solutions** — “Transform data into insights with artificial intelligence and learning.” → `/ai-ml`
  4. **Graphic Designing** — “Impactful branding, illustrations, and graphics for your visual identity.” → `/graphic-design`
  5. **UI/UX Designing** — “Engaging, user-centric interfaces to delight and empower your users.” → `/ui-ux`
  6. **AI-Generated Videos** — “AI powered video content to elevate your marketing campaign.” → `/ai-video`

**Projects** — heading “Our Projects”, intro “Showcasing our latest innovations and successful client solutions”. Three projects, duplicated in both desktop and mobile implementations (mobile wording differs by one word on #3):

| # | Title | Description (desktop / mobile) | Tech logos shown | Image |
|---|---|---|---|---|
| 1 | Restaurant Management SaaS Platform | “Multi-tenant SaaS for restaurants with menu, orders, and billing automation.” | React, Node, MongoDB | `/saas.png` |
| 2 | Oceanographic Data Chatbot | “AI chatbot visualizing oceanographic data with interactive Leaflet maps.” | Python, Django, React | `/float.png` |
| 3 | Real Estate Web Platform | Desktop: “Modern real estate site with smart filters, maps, and property management tools.” · Mobile: “…real estate **website** with smart filters…” | React, AWS, Firebase | `/real.png` |

The code supports a per-project “View Project” link (`proj.link`) but **no project defines one**, so no links render. No client names, dates, outcomes or metrics.

**How We Work** — heading “How we work”, intro “A structured approach to delivering exceptional results”, 4 steps (step icons are commented out; images show instead):

1. “Discovery & Planning” — “We analyze your requirements and create a detailed project roadmap” (`how we work/design.jpeg`)
2. “Design & Development” — “Craft UI/UX and build robust scalable systems” (`code.jpeg`)
3. “Testing & Deployment” — “Rigorous QA, launch and monitor” (`test.jpeg`)
4. “Support & Maintenance” — “Continuous improvement and client support” (`maintain.jpeg`)

**Our Tech Stack** — intro “We harness the power of modern technologies to build innovative and scalable solutions”. Marquee of logo images only (no text labels; `alt` empty). Files referenced: Angular *(broken — see §4)*, AWS, Azure, Django, Docker, Electron (`ele.svg`), Firebase, Kubernetes (`kub.svg`), MongoDB, Node, Python, React, TensorFlow, Vue. (A `flask.svg` asset exists but is not in the list.)

**Contact section** (`id="contactus"`, on every page)
- Heading: “Let's Build Something Great Together”
- Text: “Ready to transform your ideas into reality? Get in touch with our team and let's discuss how we can help your business grow.”
- Contact details: +91 8530025346 · devronic.org@gmail.com · Azad Chowk, Sadar, Nagpur, Maharashtra, India
- Form placeholders/labels: “First Name *”, “Last Name *”, “Email Address *”, “Phone Number *”, “Select Service *”, “Tell us about your project *”
- Service dropdown options (exact): Web Development · App Development · AI/ML Solutions · Cloud Services · Technical Consulting *(note: Graphic Design, UI/UX and AI Video are missing; Cloud Services/Technical Consulting are not among the 6 service cards)*
- Validation messages (exact): “First name is required”, “Last name is required”, “Email is required”, “Please enter a valid email”, “Phone number is required”, “Phone must be 10 digits”, “Please select a service”, “Message is required”, “Message must be at least 10 characters”
- Success: “✓ Thank you! We'll get back to you within 24 hours.” · Error: “✗ Something went wrong. Please try again.” · Button: “Send Message” / while sending “Sending...”

**Footer** [Live]
- Blurb: “Building innovative web, mobile, and AI/ML solutions that transform businesses and drive growth in the digital age.”
- Quick Links: Home · About Us · Services · Projects · Contact
- Services column: Web Development · Mobile App Development · AI & ML Solutions · UI/UX Design · Graphics Design (all link to `#services`)
- Get In Touch: address / phone / email as §3.1
- Legal: Privacy Policy · Terms of Service · Cookie Policy (dead `#` links)

### 3.3 Service-detail pages content [Live]

All six share the same pattern: gradient heading + one-line intro (same sentence as the home card) + portfolio grid + modal (except MobileApps/UiUx). None contain a service description, deliverables, process, pricing, FAQs or a dedicated CTA (the global contact form below is the only conversion path).

**`/websites` — “Web Development Portfolio”** · “Explore our collection of modern, scalable, and SEO-optimized websites.”

| Title | Category | Description | Live link |
|---|---|---|---|
| Chatbot | AI | “AI chatbot visualizing oceanographic data with interactive Leaflet maps.” | https://float-ai.vercel.app |
| Real Estate | Business | “Professional listing website for real estate properties.” | https://devinehomz.com |
| SaaS Dashboard | SaaS | “Interactive dashboard for restaurant management system.” | *(none — no “View Live” button)* |

**`/mobile-apps` — “Mobile App Development”** · “High-performance Android & iOS apps built with robust architecture.” Cards (title/category/link to Figma; description is placeholder):
Real Estate App / Real Estate — “Real Estate App .” · Ecommerce App / Ecommerce — “Ecommerce App .” · Food Delivery App / Food Delivery — “Food Delivery App .” · Travel App / Travel — “Travel App .” Each has an “In Detail” button linking to a public Figma design file (URLs in §5.4).

**`/ui-ux` — “UI/UX Designing”** · “Engaging, user-centric interfaces to delight and empower your users.” **The same 4 cards, images, placeholder descriptions and Figma links as `/mobile-apps`** — only the heading/intro differ.

**`/ai-ml` — “AI & ML Solutions”** · “Transform data into insights with artificial intelligence and learning.” 4 capability cards, **all four using the identical `/Services/ai.png` illustration**, no links:
Predictive Analytics / Data Science — “Forecasting trends and behaviors using advanced algorithms.” · Chatbot Integration / NLP — “Intelligent conversational agents for customer support.” · Image Recognition / Computer Vision — “Automated image analysis and object detection.” · Recommendation Engine / Machine Learning — “Personalized content recommendations for users.”

**`/graphic-design` — “Graphic Designing”** · “Impactful branding, illustrations, and graphics for your visual identity.” 2 cards:
LinkedIn Posts / Social Media — “Professional LinkedIn posts to boost your professional presence.” (modal grid: `graphic/1.png`–`10.png`) · Instagram Posts / Social Media — “Engaging Instagram posts to grow your audience.” (modal grid: `post1.png`–`post7.png`, `post11.png`–`post16.png` — note `post8–post10` do not exist in the repo and are correctly skipped).

**`/ai-video` — “AI-Generated Videos”** · “AI powered video content to elevate your marketing campaign.” 4 cards, modal plays Cloudinary MP4:
Product Demo / Marketing — “AI-generated product demonstration video.” · Social Media Ad / Advertising — “Short, engaging video ad for social media platforms.” · Explainer Video / Storytelling / “Education , Marketing , Entertainment” — “Animated explainer video simplifying complex concepts.” · Virtual Presenter / Communication — “AI avatar presenting company updates.”

### 3.4 Content that exists but is NOT rendered [Hidden]

**Team** (`comet/Team/Team.jsx`, imported in `App.jsx`, never rendered) — heading “Our Team”, intro “The brilliant minds driving innovation and excellence at Devronic Technologies.” Members (name / role / LinkedIn):

- Aqtab Zafar — “Full stack Developer & Client Relations”
- Sheikh Arbab — “Full Stack Developer & Creative Content Specialist”
- Sheikh Altamash — “Full-Stack Developer & DevOps Engineer”
- Hazim Ansari — “Python Developer & AI ML Specialist”
- Priyanka Vimul — “UI/UX Designer & Graphic Designer”
- Zaidullah Khan — “Market Analyst & Brand Strategy”

**Collaborators** (`comet/Collaborator/main.jsx`, imported, never rendered) — heading “Our Collaborators”, intro “We’re excited to partner with forward-thinking communities and platforms to expand opportunities and deliver meaningful value around the world.” Entries:

- **Muqarrib Jafri** — “Muqarrib Jafri is a prominent lifestyle, fashion, and food influencer/blogger based in Nagpur, India. He is known for sharing content related to local food places, fashion, travel, and property in the region.” → https://www.instagram.com/muqarrib_jafri_/
- **Work Lyft** — “WorkLyft is an India-based software company and student community in Nagpur that helps innovators connect, collaborate on projects, and build professional portfolios with guidance from expert developers.” → https://worklyftmain.vercel.app/

**Long-form About / Mission** (`comet/About us/About.jsx`, orphan; variable `aboutUsText` is assigned but never rendered — lint confirms unused). Exact text, the only Mission/Vision-style copy in the repo:

> “We are a passionate team dedicated to creating innovative solutions that make a difference in people's lives. Our journey began with a simple vision to transform the way people interact with technology. Through dedication hard work and unwavering commitment to excellence we have grown into a trusted partner for businesses worldwide. Our mission is to empower organizations with cutting-edge technology that drives growth and success. We believe in the power of collaboration creativity and continuous learning. Every project we undertake is an opportunity to push boundaries and set new standards of quality. Our team brings together diverse expertise from various fields creating a rich tapestry of skills and perspectives. Together we build not just products but lasting relationships with our clients and communities. Join us on this exciting journey as we continue to innovate and shape the future of technology.”

(Also commented-out in that file: “Thank you for taking the time to learn about us. We look forward to working with you!”)

### 3.5 Missing or incomplete content

- **Testimonials:** none anywhere (no quotes, ratings, client logos, or review platform links).
- **Industries served:** no industries section; only implied from projects (restaurants, real estate, oceanographic/maritime data) and portfolio categories.
- **Mission / Vision / Values:** no live standalone statements; only the buried orphan paragraph above.
- **Company facts:** no founded year, headcount, locations beyond one Nagpur address, certifications, awards, partners (beyond the hidden Collaborators), or stats (projects delivered, clients, years).
- **Projects:** 3 one-line entries, repeated twice on home; no case studies, no client names, no results/metrics, no live links (despite code support). The same 3 projects are the entire proof portfolio.
- **Services depth:** home cards are one-liners; detail pages are portfolio grids only — no “what’s included”, tech stacks per service, engagement models, timelines or pricing.
- **Duplicated/placeholder copy:** `/ui-ux` duplicates `/mobile-apps`; `/ai-ml` reuses one image 4× with generic descriptions; MobileApps/UiUx descriptions are placeholders (“Real Estate App .”); contact-form dropdown omits 3 of the 6 services and lists 2 services not offered as cards.
- **Legal/trust pages:** Privacy Policy, Terms of Service, Cookie Policy are dead `#` links; no consent/privacy notice on the form; no careers, blog, FAQs, or Sitemap.
- **Contact alternatives:** no WhatsApp, booking/calendar link, or map — only phone/email/address text (not even `tel:`/`mailto:` links).

---

## 4. Asset inventory

**Totals:** `public/` = **80 files, 57 MB** (src itself is only 506 KB of code; `node_modules` 270 MB is not shipped). Presence/usage below was cross-checked programmatically against every `src/**` file and `index.html`; identical-file duplicates were checked by MD5 (no two public files are byte-identical — “duplicates” below are same-image/different-file cases).

### 4.1 Logos and brand marks

| Asset | Size | Used? | Notes |
|---|---|---|---|
| `public/rem.png` | 23 KB | **Yes** — Navbar `/rem.png`, Footer `rem.png` (relative) | The working logo: blue “D” swoosh on transparency, cropped tight. Rendered at 45 px (nav, circular mask via CSS `border-radius:50%`) / 40 px (footer). |
| `public/devlogo.png` | 141 KB | **Yes** — favicon in `index.html` | Same D-swoosh inside a white circle with drop shadow. Declared `type="image/svg+xml"` but is actually a PNG (mismatch). |
| `src/assets/devlogo.png` | 83 KB | **No** — never imported | Same artwork again at different compression. Pure duplicate; candidate for removal in redesign. |

Logo artwork (viewed during audit): a bold blue gradient letterform (dark navy → bright blue) suggesting a “D” made of two flowing bands, on white/transparent. **Brand tension to resolve in redesign:** the logo is blue, while the website’s dominant brand colour is purple `#7057dc` — the two never meet (purple is used for headings/cards; blue only in the logo and footer legacy gradient `#667eea/#764ba2`).

### 4.2 Images by folder (used / unused / broken)

**Root (`public/`):** `float.png` (422 KB, Projects), `real.png` (964 KB, Projects), `saas.png` (521 KB, Projects) — all used. Note these are also the “small” versions of the portfolio screenshots (§4.3).

**`Services/` (service illustrations + AI-video thumbs, all PNG, 0.6–2.2 MB each):** Used: `web.png` 1,282 KB, `md.png` 1,095 KB, `ai.png` 1,021 KB (×4 on AI/ML page + service card), `gd.png` 1,236 KB, `ui.png` 1,197 KB, `vid.png` 961 KB, `Demo.png` 1,850 KB, `Alrahman.png` 618 KB, `Story.png` 2,014 KB, `Atozz.png` 836 KB. **Unused: `Addrezz.png` (2,231 KB) and `AtoZ (1).png` (1,077 KB, filename contains spaces/parentheses)** — likely earlier AI-video thumbnails replaced by the Cloudinary set.

**`services portfolio/website/`:** Used: `floatSmall.png` 449 KB + `float.png` 3,899 KB (modal full), `devSmall.png` 1,297 KB + `dev.png` 4,772 KB, `saanSmall.jpg` 92 KB + `saas.png` 4,560 KB. Unused: `float2.png` 388 KB. The “full” images are 3.9–4.8 MB PNGs loaded only in modals — the single biggest performance liability (§6.3).

**`services portfolio/app/`:** `real.png` 252 KB, `ecom.png` 445 KB, `food.png` 425 KB, `travel.png` 713 KB — used on both `/mobile-apps` and `/ui-ux`.

**`services portfolio/graphic/`:** 23 PNGs (65 KB–1,323 KB): `1.png`–`10.png` (LinkedIn set) and `post1.png`–`post7.png`, `post11.png`–`post16.png` (Instagram set) — all used in the GraphicDesign modals. No `post8/9/10` files exist (and none are referenced — correct).

**`team/`:** Used by the hidden Team section: `aq.jpg` 140 KB, `ar.webp` 36 KB, `a.png` **6,579 KB** (largest file in the repo — a full-resolution photo used as a ~250 px avatar), `h.jpg` 1,049 KB, `p.JPG` 360 KB, `z.jpg` 1,315 KB. Unused: `ar.png` 1,129 KB (superseded by `ar.webp`).

**`colaborator/` (sic):** `muk.jpg` 173 KB, `work.jpg` 167 KB — used by the hidden Collaborators section.

**`how we work/`:** `about.jpeg` 93 KB (About section image, referenced with a relative path containing a space: `src="how we work/about.jpeg"`), `design.jpeg` 24 KB, `code.jpeg` 26 KB, `test.jpeg` 25 KB, `maintain.jpeg` 24 KB (HowWeWork steps).

**`technologies/` (15 files):** Used in Tech marquee/projects: `aws.svg`, `azure.svg`, `django.svg`, `docker.png`, `ele.svg`, `firebase.png`, `kub.svg`, `mongo.svg`, `node.svg`, `python.svg`, `react.svg`, `Tensorflow.svg`, `vue.svg`.
- **BROKEN reference:** the marquee requests `/technologies/angular.svg`, but the file on disk is **`anjular.svg`** (misspelled) — Angular logo 404s in production.
- **Unused:** `anjular.svg` (see above) and `flask.svg` (77 KB — largest SVG, not referenced anywhere).

### 4.3 Duplicates and unsuitable assets

- **Same screenshot, two files:** root `float.png` vs `services portfolio/website/float.png` (422 KB vs 3,899 KB — different resolutions, plus unused `float2.png`); root `saas.png` vs `website/saas.png` (521 KB vs 4,560 KB); root `real.png` vs `app/real.png` (964 KB vs 252 KB). Redesign should keep one optimized master per project.
- **Logo ×3** (§4.1) — keep one transparent master + one favicon.
- **Filename hygiene:** spaces in many paths (`how we work/…`, `services portfolio/…`, `AtoZ (1).png`) and mixed case (`p.JPG`, `Tensorflow.svg`, `Services/` vs `services portfolio/`) — fragile on case-sensitive hosting/CDNs and awkward in URLs; spaces in `src` attributes rely on browser encoding. All should be renamed (kebab-case) in the redesign.
- **Oversized originals:** `team/a.png` 6.5 MB avatar, four ≈4–5 MB website screenshots, `Services/*.png` ≈1–2 MB illustrations. None are resized/compressed (no build-time image pipeline; Vite copies `public/` verbatim). No `srcset`/responsive variants except the manual “Small/full” pairs on `/websites`.
- **Suitability verdict:** Keep (after compression/resize): all 6 service illustrations, the 3 project screenshots, the graphic-design post sets, app screenshots, team photos (the 6 people in §3.4), collaborator images, how-we-work photos, tech SVGs (fix Angular name), and the logo. Retire/ignore: `Addrezz.png`, `AtoZ (1).png`, `float2.png`, `team/ar.png`, `technologies/flask.svg` (unless Flask joins the stack list), duplicate `src/assets/devlogo.png`. External stock defined in `mobile.jsx` (`images.unsplash.com…` ×3) is **never rendered** (dead data) — do not carry over.

### 4.4 Fonts

Loaded from Google Fonts in `index.html` (3 identical `<link>`s): **Baloo Bhai 2** (400–800 variable — hero/headings/card titles, via `font-family:"Baloo Bhai 2"`), **Poppins** (100–900 + italics — Loader, TextReveal), **Roboto** (100–900 + italics — body/nav/footer/cards; casings vary `"roboto"`/`roboto`), **Roboto Condensed** (loaded, never used). No self-hosted/local fonts, no `font-display` tuning beyond Google’s `display=swap`, no preload. Redesign should subset to the 2 families actually used, at the 2–3 weights actually used, and load once (ideally self-hosted).

### 4.5 Existing brand colours (as implemented)

| Role | Colour(s) | Where |
|---|---|---|
| Primary brand purple | `#7057dc` (81 occurrences — most-used hex in codebase) | All `GradientText` headings (with white `#ffffffff`), Projects card background, loader gradient start |
| Secondary purples | `#5227FF`, `#a09eff`, `#B19EEF`, `#b18aff`, `#7954ff`, `#8062f5` | LiquidEther palette, loader gradient end, hover states, About popup |
| Background | `#000` black (body), `#060010` (gradient overlay base), `#1a1a2e`/`#16213e` (footer navy gradient) | Global |
| Legacy blue gradient | `#667eea → #764ba2` | Footer heading rules, link hover, icons (older palette still visible alongside purple) |
| Logo blue | ≈ navy→bright blue gradient (artwork) | Logo only |
| Text | `#fff`/white headings; secondary text `#d4dbfc`, rgba(255,255,255,0.7–0.83) | Throughout |
| Process accents | `#27e0b8`, `#51cfff`, `#8062f5`, `#feca57` | HowWeWork step borders/glows |
| Functional | `#ef4444` red (errors), `#10b981`/emerald (success) | Contact form states (incl. orphan CSS) |

No colour tokens/variables exist — hex values are copy-pasted per file (the same gradient-heading colour array is repeated in 10+ files).

---

## 5. Existing functionality

### 5.1 Navigation and routing behaviour

- **Navbar:** home anchors (`#services`, `#projects`, `#aboutus`, `#contactus`) work on `/` (all four ids exist). On service pages only a “Home” link shows — **no way from a service page to another service or to a home section except via Home + scroll**. Logo is not clickable. Mobile menu toggles via `useState`; menu does not close on link click (state persists), no Escape/outside-click close, hamburger is a mouse-only `<div>`.
- **Footer Quick Links:** `Home` works (`Link to="/"` + scroll-to-top). `About Us` calls `scrollToSection("about")` and `Contact` calls `scrollToSection("contact")` — **those ids do not exist** (`aboutus`/`contactus` do), and `preventDefault()` also cancels the router navigation, so both links are dead everywhere; on service pages they can never work. `Services`/`Projects` targets exist but only work if already on home. Footer “Services” column items are plain `<a href="#services">` (home anchor, not the service pages).
- **Service cards** use plain `<a href="/websites">` etc. → **full page reloads** instead of client-side `<Link>` navigation (loses SPA state, re-runs the fake loader? No — loader only on first mount; but reload re-downloads the 1.17 MB bundle from cache and scrolls to top inconsistently).
- **No scroll restoration:** navigating to a service page and back lands wherever the browser left it; only Footer “Home” forces scroll-to-top. Back/forward anchor behaviour with Lenis instances is untested territory (§8).
- **Duplicate `id="projects"`:** both Projects## components render on home (desktop + mobile variants), so the DOM contains two elements with `id="projects"`; `#projects` anchor resolves to the first (desktop) even when it is CSS-hidden on small screens.
- **Modals (service pages):** click card → modal, backdrop click or × closes, body scroll locked via `document.body.style.overflow`. No Escape-key handling, no focus trap/return, modal content is not keyboard-accessible (card is a `<div onClick>`). `AiVideo` modal autoplays the MP4.

### 5.2 Deployment / serving

`vercel.json` rewrites all paths to `/index.html` (required for direct visits to `/websites`, `/ai-ml`, etc.) and caps `api/**` functions at 10 s. There is no prerendering/SSR — every route serves the same 2 KB shell and renders client-side (SEO implication §6.4). Vite dev server is pinned to port 3000 with permissive `allowedHosts` for tunnels (ngrok/vercel/netlify dev previews).

### 5.3 Contact form and integrations

- **Component:** `LandingContact.jsx` (imported as `ContactForm` in `App.jsx`), rendered on every page at `#contactus`.
- **Flow:** client-side validation (all fields required; email regex; phone stripped to digits must be exactly 10; message ≥10 chars) → `POST /api/send-email` JSON `{name, email, phone, service, message}` → Vercel function `api/send-email.js` sends via **Nodemailer Gmail** (`EMAIL_USER`/`EMAIL_PASS`, recipient `EMAIL_TO` or `EMAIL_USER`) with subject `New Contact Form Submission from {name}` → success clears form and shows “✓ Thank you! We'll get back to you within 24 hours.” for 5 s; failures show a generic error. CORS is `*` (any origin may POST). **No server-side validation/sanitisation** beyond presence checks — `name/email/message` are interpolated raw into HTML email (injection/spam risk), and the 405/400 handling is the only guard. No rate-limiting, CAPTCHA, honeypot, or consent checkbox.
- **Dead integrations still installed:** `@emailjs/browser` and `emailjs` are in `package.json` but **no code imports them** (the Nodemailer API replaced EmailJS; an unused `formRef`/EmailJS-era pattern may linger — `formRef` is attached but never used). `dotenv` is installed but unused (Vercel provides env vars).
- **`api/test-env.js`** is a leftover debug endpoint that reports whether mail env vars are set (and a 3-char prefix of `EMAIL_USER`) with a mismatched module system (`module.exports` in an ESM package — it also fails lint). Should not ship publicly.
- **Required environment (not documented in repo):** `EMAIL_USER`, `EMAIL_PASS` (Gmail/app password), optional `EMAIL_TO`. There is no `.env.example`; setting the site up locally requires reading `api/send-email.js`.
- The orphan `src/components/ContactForm.css` (305 lines) is **not** the form’s stylesheet (the live one is `LandingContact.css`) — a leftover from an earlier form iteration.

### 5.4 External and social links (complete inventory)

**Social (Footer, all `target=_blank rel=noopener noreferrer`, with aria-labels):**
LinkedIn https://www.linkedin.com/company/devronic-technologies · GitHub https://github.com/devronic-tech · YouTube https://youtube.com/@devronic_technologies?si=XVhpgj28b3ACLZ7S · Instagram https://www.instagram.com/devronic.tech?igsh=MTJwMDJ6NXlpZDJ0cg==

**Team LinkedIn (hidden Team section only):** aqtab-zafar-a05279260 · arbab-sheikh-075550258 · sheikhaltamash · mohd-hazim-ansari-05107b374 · priyanka-vimul-327b71287 · zaid-khan-420707258

**Collaborators (hidden):** Instagram https://www.instagram.com/muqarrib_jafri_/ · https://worklyftmain.vercel.app/

**Portfolio live links:** https://float-ai.vercel.app (Chatbot) · https://devinehomz.com (Real Estate)

**Figma “In Detail” links (MobileApps + UiUx, public design files):** Realstate-Ui-Kit `sZyu5Dnbisal4grIPUkhWe`, Ecommerce-App-UI-Kit `DspaBDftisfHVQbav7lUVQ`, Food-Delivery-App-UI-Kit `0xPL5mEA9q9SBHDj62Zv95`, Travel-app-design-ui `HDD9Qoo3H9QPx6uaohqyYE` (full URLs in code; two have trailing spaces in the strings — harmless after trim by browsers, but sloppy).

**Videos (AiVideo modal):** 4 Cloudinary MP4s under `res.cloudinary.com/ds5boznpl/video/upload/…` (Product Demo, Alrahman/social-ad file `Video_uowssn.mp4`, `Alrahman_final_2_1_bumdut.mp4`, `A_to_Z_video_2_piqicw.mp4`).

**Other externals:** Google Fonts (×3 links); 3 Unsplash image URLs defined but never rendered in `mobile.jsx`; `http://www.w3.org/2000/svg` (SVG namespace only).

### 5.5 Animations and interactions (must-understand before redesigning)

| Effect | Implementation | Where |
|---|---|---|
| Fake percentage loader with split-char “Devronic” | GSAP SplitText (`ActualSplit`) + interval | Entry, ~2.4 s |
| Full-screen interactive fluid ether background | three.js WebGL (`LiquidEther`), mouse-force on desktop, auto-demo otherwise | Site-wide, fixed |
| Rotating hero word (Design→Develop→Deploy→Disrupt, 1.6 s) | motion spring stagger | Hero |
| Word blur-in subtitle | motion keyframes + IntersectionObserver | Hero |
| Animated gradient headings | CSS `@keyframes gradient` on background-clip:text | Every section |
| Scroll word-reveal About | scroll listener → per-word opacity | About (`#aboutus`) |
| 3D tilt + glare service cards | CometCard mouse handler (`rotateX/Y 17.5deg`, scale 1.05) | Services |
| Stacking project cards | Lenis inner scroller + manual transforms (411-line `SingleProject.jsx`) | Desktop Projects |
| Horizontal-scroll projects + process | GSAP ScrollTrigger pin + scrub + `containerAnimation` card/arrow/icon tweens; Lenis synced via gsap ticker | Mobile Projects, HowWeWork |
| Infinite tech-logo marquee | RAF velocity loop, pause/scale on hover (`LogoLoop`) | Tech Stack |
| Backdrop gradual blur strip | `GradualBlur` (mathjs) | Hero bottom |
| Modal zoom/fade (portfolio) | CSS animations on cards/modal | Service pages |
| Smooth scrolling everywhere | CSS `scroll-behavior:smooth` + multiple Lenis instances + `scrollIntoView({behavior:'smooth'})` | Global — **conflicting mechanisms** (§6/§8) |
| Magnetic/tilt collaborator card (unused) | motion springs (`TiltedCard`) | Hidden code only |

Accessibility note: only `tech.css` contains a `prefers-reduced-motion` block (for the marquee); the WebGL background, pinned horizontal scrolls, rotating text and loader have **no reduced-motion or pause affordances**.

### 5.6 Functionality that must be preserved in any redesign

1. Contact form → email delivery (fields, validation rules, success/error behaviour) — re-implemented safely (§9), same recipient/env contract or a documented migration.
2. All 8 URLs (`/`, `/services`, `/websites`, `/mobile-apps`, `/ai-ml`, `/graphic-design`, `/ui-ux`, `/ai-video`) — these are presumably indexed/linked; keep as routes or 301s.
3. The 6 service-detail portfolios incl. live links (float-ai.vercel.app, devinehomz.com), Figma links, graphic post sets, and the 4 Cloudinary AI videos (or re-hosted equivalents).
4. Social links (LinkedIn/GitHub/YouTube/Instagram) and contact details (phone/email/address) exactly as in §3.1/§5.4.
5. Brand assets worth keeping: logo, service illustrations, project screenshots, team/collaborator photography (currently hidden — decision needed, §9).
6. The Vercel deployment shape (SPA rewrite + `api/send-email` function) unless deliberately replaced.

---

## 6. Responsive, performance, accessibility and SEO audit

*Method: code-based audit of all CSS breakpoints/styles plus a verified production build. No browser/screenshot QA was performed (no redesign was implemented); layout-risk items below are stated from the CSS/JS evidence and should be visually confirmed in the redesign QA phase.*

### 6.1 Breakpoint system (as implemented)

There is no shared breakpoint token. Per-file `@media` queries cluster around: **≤1024 px** (tablet tweaks in Services.mobile, TextReveal, Websites), **≤768 px** (the dominant “mobile” breakpoint — navbar hamburger, hero, footer, most sections; JS also tests `window.innerWidth <= 768` in 5 components), **≤720/700 px** (`index.css .info`, HowWeWork, tech marquee), **≤640/600 px** (Collaborator, Projects desktop-hide), **≤500 px** (Graphic/Mobile portfolio grids), **≤480 px** (small phones — many files), **≤420 px** (hero micro-tuning). Desktop-first max-width queries throughout; multiple files contain several overlapping/conflicting blocks for the same selector (e.g. `Hero.mobile.css` redefines `.heroP`/`.glass-cta` three times under ≤768 px; `Loader.css` defines `.loader-container` twice with conflicting backgrounds).

### 6.2 Concrete layout problems found

- **Projects dead zone 481–600 px:** desktop `Projects` is `display:none` at ≤600 px (`Projects.css:97-99`), while `MobileProjectScroll` only becomes `display:block` at ≤480 px (`mobileProject.css:213-215`; its ≤768 px block never restores `display`). Between 481–600 px **neither projects variant is visible**, yet both still mount Lenis/GSAP pinning work and both carry `id="projects"`.
- **Both Projects variants always mount:** JS (two Lenis instances, GSAP ScrollTrigger pins) runs for the CSS-hidden variant on every viewport — wasted work and a source of scroll hijacking/jank.
- **Fixed pixel widths:** hero subtitle and `.info` are `width:800px` desktop (`.info` collapses to 300 px ≤720 px); project images forced to `650×350px !important` (`.scroll-card-img`) then `height:220px` inline — overflow risk on tablet widths (601–900 px) where the desktop card layout still applies.
- **Navbar:** `min-width:300px` + `width:88vw !important` ≤768 px plus a redundant `.nav_main{width:300px !important}` — on very narrow screens (≈320 px) the pill + logo + hamburger is cramped; the dropdown is absolutely positioned under a 54 px bar.
- **Service pages** have almost no responsive CSS (AiMl/AiVideo/UiUx have **no media queries at all**; Graphic/Mobile only ≤500 px) while Websites (8244 B CSS) has a full 480/768/1024 set — the six pages will scale inconsistently, especially the modals with 4–5 MB images (`modal-content` max-widths 1000–1200 px).
- **Hero mobile CSS conflicts** (§6.1) make the ≤420 px/small-phone hero unpredictable (font-size set to 1 rem in one block, 2 rem/1.5 rem in later blocks).
- **Horizontal pinned sections** (HowWeWork, mobile projects) trap vertical scroll and are a known mobile UX/a11y risk; HowWeWork additionally creates a new global Lenis on the home page while ScrollStack creates its own — nested/ competing smooth-scroll contexts.

### 6.3 Performance (image optimisation and loading)

- **Bundle (verified build to a temp dir, 30 Dec 2026):** `index-*.js` **1,176.67 kB (gzip 354.03 kB)**, `index-*.css` 50.38 kB (gzip 9.65 kB), HTML 2.04 kB. Vite warns the chunk exceeds 500 kB. **No route-level code-splitting** — `/ai-video` downloads three.js/GSAP/motion/Lenis even though most is only needed on home; all 8 routes ship in one chunk. `three` (LiquidEther) + GSAP + motion + Lenis + mathjs all load upfront behind the fake loader.
- **Images:** 57 MB in `public/` copied verbatim; largest: `team/a.png` 6,579 KB, `website/dev.png` 4,772 KB, `website/saas.png` 4,560 KB, `website/float.png` 3,899 KB, `Services/Addrezz.png` 2,231 KB (unused but still copied/deployed), most other PNGs 0.4–2 MB. **Only 1 of 32 `<img>` sites sets `loading`** (the `LogoLoop` component’s images are `lazy/async`); hero-adjacent and above-fold images have no `fetchpriority`, width/height attributes (layout shift), or responsive `srcset` (except the manual Small/full modal pairs). Formats are PNG/JPG only — no WebP/AVIF anywhere (team `ar.webp` is the lone exception).
- **Fonts:** the same 4-family, all-weights Google Fonts CSS is requested **three times** in `index.html`; Poppins/Roboto each request 18 faces; Roboto Condensed is unused. This delays FCP/LCP and triggers repeated CSS parsing (browser may cache, but it is pure waste).
- **Runtime cost:** fixed full-screen WebGL fluid simulation (resolution 0.5, 32 iterations ×2 passes) running continuously even when off-screen (it does use IntersectionObserver to pause — good) + up to 3 simultaneous Lenis RAF loops + GSAP tickers on home. Battery/thermal cost on low-end mobiles is significant; there is no quality scaling by device beyond pixelRatio≤2.
- **Videos:** Cloudinary MP4s only load on modal open (good), but with `autoPlay` and no poster/fallback image sizing specified beyond the thumb.

### 6.4 Accessibility issues

- **Heading hierarchy:** there is **no `<h1>` in rendered JSX** (the only h1-capable code is the unused `tag` switch in `ActualSplit.jsx`; headings are `<div>`s from `GradientText` or `<h2>/<h3>` in cards). Screen readers get no page title structure; service pages likewise start at gradient divs.
- **Landmarks:** no `<header>`/`<main>` anywhere; one `<nav>`, one `<footer>`, five `<section>`s. Main content is unlandmarked div soup.
- **Interactive elements:** hamburger is a clickable `<div>` (no `role=button`, `tabIndex`, `aria-expanded/controls`, keyboard support); portfolio cards are `<div onClick>` (not focusable/Enter-activatable); modals have no `role=dialog`, `aria-modal`, Escape handling, or focus management; navbar logo alt is literally “logo”.
- **Images:** empty `alt=""` on team photos (6×) and collaborator photos (2×) — those people/images are invisible to AT; tech logos have generic `alt="tech"` in Projects and filename-derived alts in mobile projects, empty in the marquee; HowWeWork images use `alt="hello"`; service illustrations mostly have sensible alts (good). decorative vs informative intent is inconsistent.
- **Forms:** inputs rely on placeholders only (no `<label>` elements); error text is not linked via `aria-describedby`/`role=alert`; phone validation (exactly 10 digits) rejects `+91 …` formats users naturally paste (the site itself displays `+91 8530025346`).
- **Colour/contrast & motion:** muted subtitle text `rgba(255,255,255,0.678)` over a moving WebGL background; gradient text (purple→white) on black is borderline for small sizes; **no `prefers-reduced-motion` support** except the tech marquee; rotating/pinned animations cannot be paused.
- **Focus styles:** only 7 `:focus` occurrences across all CSS (mostly form inputs); no visible focus ring for links/buttons/cards.
- **Touch:** `CometCard`/tilt and LiquidEther cursor effects are mouse-only (gracefully inert on touch, but the LiquidEther canvas still costs GPU on mobile before its ≤768 px `pointer-events:none` override).

### 6.5 SEO issues

- Single `<title>Devronic</title>` + one meta description for **all 8 routes**; no per-page titles/descriptions, no Open Graph/Twitter cards, no canonical, no `robots.txt`, no sitemap, no JSON-LD structured data (Organization/LocalBusiness would fit the Nagpur address).
- Client-only rendering: crawlers must execute JS + wait out a ~2.4 s fake loader (content is absent from DOM until loader completes — `App.jsx` renders Routes only after `showLoader` flips) before seeing any copy. Headings are divs, so even rendered pages expose weak semantics to indexers.
- Broken/duplicate addressing: duplicate `id="projects"`, dead footer anchors (`#privacy` etc. will be crawled as URLs), Angular logo 404, paths with spaces/case variation (`/Services/…` vs `/services portfolio/…`, `p.JPG`) risk crawler/host mismatches.
- Image SEO: no width/height, mostly descriptive alts only on service cards; project/tech images have generic alts.
- The unused-but-imported Team/Collaborators and orphan About copy mean **valuable E-E-A-T content (real people, LinkedIn profiles) exists but is invisible to users and crawlers**.

---

## 7. Dependencies

Scripts (`package.json`): `dev` (vite), `build` (vite build), `lint` (eslint with `--max-warnings 0` — currently failing), `preview` (vite preview). No `test` script.

### 7.1 Runtime dependencies

| Package | Version | Actually used? | Where / verdict |
|---|---|---|---|
| `react` / `react-dom` | ^18.2.0 | Yes | Entire app. |
| `react-router-dom` | ^7.6.2 | Yes | `App.jsx`, Navbar, Footer. |
| `gsap` | ^3.13.0 | Yes | ScrollTrigger pinning (Projects, HowWeWork, mobile projects, ActualSplit, TypeText). |
| `@gsap/react` | ^2.1.2 | Yes | `useGSAP` in `ActualSplit.jsx` (Loader). |
| `motion` | ^12.18.1 | Yes | `motion/react` in SplitText/BlurText/RotatingText/TiltedCard. |
| `framer-motion` | ^12.18.1 | **No** | Never imported (superseded by `motion`). Remove in redesign. |
| `lenis` | ^1.3.13 | Yes | ScrollStack, HowWeWork, mobile projects (multiple simultaneous instances). |
| `three` | ^0.181.0 | Yes | `LiquidEther.jsx` WebGL background (major bundle weight). |
| `ogl` | ^1.0.11 | **No** | Never imported. Remove. |
| `mathjs` | ^15.0.0 | Yes (trivially) | `GradualBlur.jsx` uses `pow`/`round`. Replace with `Math.pow` and drop. |
| `nodemailer` | ^7.0.11 | Yes (serverless) | `api/send-email.js` only. |
| `@emailjs/browser` | ^4.4.1 | **No** | Never imported (legacy). Remove. |
| `emailjs` | ^4.0.3 | **No** | Never imported (legacy). Remove. |
| `react-icons` | ^5.5.0 | Nominally | Imported in `Tech.jsx` but all symbols unused (lint errors). Either use or remove. |
| `clsx` | ^2.1.1 | **No** | Never imported. Remove. |
| `tailwind-merge` | ^3.3.1 | **No** | Never imported. Remove (unless Tailwind is genuinely adopted in redesign). |
| `dotenv` | ^16.5.0 | **No** | Never imported; env comes from Vercel. Remove or use properly with `.env.example`. |

### 7.2 Dev dependencies

`vite` ^5.1.4, `@vitejs/plugin-react` ^4.2.1, `tailwindcss` ^4.1.10 + `@tailwindcss/postcss` ^4.1.10 + `autoprefixer` ^10.4.21 + `postcss` ^8.5.6 (**configured in PostCSS but Tailwind is never applied** — §1.1), `eslint` ^8.56.0 + `eslint-plugin-react` ^7.33.2 + `eslint-plugin-react-hooks` ^4.6.0 + `eslint-plugin-react-refresh` ^0.4.5, `@types/react` ^18.2.56 + `@types/react-dom` ^18.2.19 (types installed but project is plain JS — no `tsconfig`; harmless but unused).

### 7.3 Version-skew notes

- React 18.2 with `react-router-dom` 7 and `motion` 12 are major-version-newer than the React major — works today (verified build), but the redesign is the right moment to align majors deliberately rather than by drift.
- Browserslist/baseline data warnings appear at build time (stale caniuse-lite) — cosmetic until a dependency pass is approved.
- `api/test-env.js` uses CommonJS in an ESM package (`"type":"module"`) — on Vercel this file may error; it also fails ESLint (`module`/`process` undefined in browser env).

---

## 8. Technical issues

Severity: **C**ritical (broken/misleading for users) · **H**igh (major perf/a11y/SEO debt) · **M**edium (maintainability) · **L**ow (hygiene).

### Critical

- **C1 — Broken footer quick links.** `scrollToSection("about")` / `("contact")` target non-existent ids (`aboutus`/`contactus` are real); `preventDefault` kills router navigation. Two of five footer links do nothing anywhere. (`Footer.jsx:114-156`)
- **C2 — Projects invisible at 481–600 px** (desktop hidden ≤600 px, mobile variant shown only ≤480 px) + duplicate `id="projects"` in DOM. (`Projects.css:97-99`, `mobileProject.css:213-215`, `Projects.jsx:66`, `mobile.jsx:134`)
- **C3 — Team & Collaborators built but invisible.** Imported in `App.jsx` lines 16–17, never rendered; lint flags them unused. Real people/companies the business presumably wants to show are absent from the live site.
- **C4 — Angular tech logo 404.** Marquee references `/technologies/angular.svg`; file is `anjular.svg`. (`Tech.jsx:12`)
- **C5 — Fake loader hides all content for ~2.4 s**, including from crawlers/no-JS-with-delayed-hydration; real content timing is unrelated to the timer. (`App.jsx:26-31`, `Loader.jsx:8-21`)

### High

- **H1 — 1.17 MB single-chunk JS, no code-splitting**; heavy libs (three/GSAP/motion/Lenis/mathjs) ship to every route. Verified build (§6.3).
- **H2 — 57 MB of unoptimized images** copied verbatim from `public/`; multi-MB PNGs (6.5 MB avatar, 4–5 MB screenshots); only 1/32 images lazy-loaded; no responsive variants/WebP/AVIF/width-height (CLS).
- **H3 — Triple-loaded Google Fonts** (identical link ×3 in `index.html`), all weights of 4 families, one family unused.
- **H4 — Conflicting smooth-scroll systems:** CSS `scroll-behavior:smooth` + up to three independent Lenis instances (ScrollStack inner scroller, HowWeWork global, mobile-projects global) + GSAP pinning + `scrollIntoView` — scroll hijacking, anchor jumps fighting pinning, mobile jank.
- **H5 — Accessibility baseline missing:** no `<h1>`/`<header>`/`<main>`, placeholder-only form labels, mouse-only hamburger & cards, modals without dialog semantics/Escape/focus handling, empty/generic alts (`alt="hello"`, `alt="tech"`), near-absent focus styles, no reduced-motion support for the heavy animations.
- **H6 — SEO baseline missing:** one title/description for 8 routes, no OG/Twitter, canonical, robots, sitemap, or structured data; div-based headings; dead legal anchors crawlable as URLs.
- **H7 — Contact endpoint weaknesses:** wildcard CORS, no server-side sanitisation/validation (raw HTML interpolation into email), no CAPTCHA/rate-limit/honeypot, phone rule rejects `+91` formats, dropdown omits 3 offered services. (`api/send-email.js`, `LandingContact.jsx:36-43,249-257`)
- **H8 — `/ui-ux` duplicates `/mobile-apps`** portfolio verbatim; `/ai-ml` cards share one image — misleading portfolio presentation.

### Medium

- **M1 — Lint fails globally:** 233 problems (230 errors, 3 warnings) — prop-types everywhere, unused vars/imports (`Team`, `Collaborators`, `Si*` icons, `React` imports, `useState` in UiUx/MobileApps), `react/no-unescaped-entities`, hooks-deps warnings in `SingleProject.jsx`. `npm run lint` uses `--max-warnings 0`, so CI (if added) would be red from day one.
- **M2 — Dead code mass:** orphan `About.jsx`+CSS, `colaborator.jsx` (TiltedCard), duplicate `BlurText.jsx` vs `SplitText.jsx` (with Hero importing BlurText from the SplitText file), unused `ShinyText`/`TypeText` (TextType imported but never rendered in HowWeWork), empty `App.css`, orphan `components/ContactForm.css`, unused ScrollProvider consumer, dead Unsplash data in `mobile.jsx`, commented-out hero headline/icons. Bundle/tree-shaking mitigates some, but new contributors cannot tell what is live.
- **M3 — Copy-paste architecture:** six service pages duplicate grid/modal logic and ~3,000 B CSS clones each (with a comment in `MobileApps.css` admitting duplication); project data duplicated desktop/mobile with wording drift; heading colour array repeated 10+ times; form validation only on client.
- **M4 — Plain `<a href>` for internal service routes** (full reloads) mixed with `<Link>` elsewhere; no route scroll-restoration; `/services` route orphaned (nothing links to it).
- **M5 — No legal pages** behind Privacy/Terms/Cookie footer links; form collects personal data with no privacy notice/consent.
- **M6 — Figma dependency for portfolio proof:** MobileApps/UiUx “In Detail” proof lives in public Figma files (access can be revoked/changed by owners; descriptions are placeholders).
- **M7 — `api/test-env.js` debug endpoint** shipped (env presence + email prefix), wrong module system for the package type.
- **M8 — No `.env.example`, no setup docs**; `README.md` is the Vite template; package name/version are defaults (`frontend` 0.0.0).

### Low

- **L1 — Unused dependencies** (§7.1): `framer-motion`, `ogl`, `clsx`, `tailwind-merge`, `@emailjs/browser`, `emailjs`, `dotenv`; Tailwind installed+PostCSS-wired but never applied (dead config inviting confusion).
- **L2 — Favicon `type` mismatch** (`image/svg+xml` for a PNG); logo triplicated (§4.1).
- **L3 — Filename hygiene:** spaces (`how we work/`, `services portfolio/`, `AtoZ (1).png`), case chaos (`p.JPG`, `Tensorflow.svg`, `Services/`), misspellings (`colaborator/`, `anjular.svg`).
- **L4 — Misc:** `console.error/warn` left in contact flow; irregular whitespace in collaborator copy (lint); duplicate `.loader-container` CSS rules; Hero’s unused `SplitText` import and commented-out block; Browserslist staleness warnings at build.

---

## 9. Recommendations for the redesign

### 9.1 Content & IA (decisions/asks for Devronic)

1. **Surface the hidden proof:** render Team (6 people with LinkedIn) and Collaborators (Muqarrib Jafri, Work Lyft) — or explicitly retire them. Promote the orphan About/Mission paragraph (§3.4) into a real About page/section with a clean Mission/Vision/Values structure.
2. **Close content gaps before design:** testimonials (ask clients), industries served, quantified results per project (client, scope, outcome/metric, live link for the SaaS dashboard too), founded year/company facts, FAQs, and Privacy/Terms pages (footer already promises them). Implement the dormant `proj.link` for the 3 projects.
3. **Fix service pages:** give each service its own real portfolio/proof — `/ui-ux` must not mirror `/mobile-apps`; `/ai-ml` needs distinct visuals per capability; replace “Real Estate App .” placeholder descriptions; add deliverables/tech/engagement-model copy per service. Decide whether Figma links remain public proof or move in-house.
4. **Align the contact form** with the offer: dropdown options = the 6 services (+ “Other”); accept `+91` phone formats; add labels, consent/privacy line, and a WhatsApp/calendar alternative if the business wants faster response.
5. **IA:** keep the 8 URLs (§5.6) or 301 them deliberately; add a proper `/services` index (today’s orphan route) linked from nav; make the logo a Home link; give non-home pages full nav (Services dropdown or section links) instead of only “Home”.
6. **Brand reconciliation:** logo blue vs site purple (§4.5). Pick the primary palette and derive tokens (the purple `#7057dc` + near-black system is distinctive and fully documented as existing equity; the logo may need a purple-safe variant or the palette should shift). Lock heading font (Baloo Bhai 2 vs Poppins) and body font (Roboto) to ≤2 families × ≤3 weights.

### 9.2 Engineering recommendations

1. **Rebuild on the same proven base with alignment discipline:** React + Vite + React Router is fine; align majors (React 19 / Router 7 / motion) intentionally, add TypeScript, ESLint flat config fixed to zero, and Prettier. Either **actually adopt Tailwind** (with directives/config) or remove it — do not keep dead PostCSS config.
2. **Performance budget:** route-level `React.lazy`/code-splitting (home hero anims only on home; three.js lazy or replaced by a lighter canvas/CSS effect with a static fallback); target <200 kB gzip initial JS. One global Lenis (or none) integrated with ScrollTrigger properly; respect `prefers-reduced-motion` (disable pinning/horizontal-scroll traps, WebGL, rotating text).
3. **Resolve the Projects duplication:** one responsive Projects implementation (no dual desktop/mobile components, no 481–600 px dead zone, single `id`). Same single-source data file for projects/services (eliminates desktop/mobile wording drift and the UiUx/MobileApps copy-paste).
4. **Images pipeline:** move assets out of `public/` verbatim-copy into processed assets (WebP/AVIF + responsive `srcset`, explicit dimensions, lazy below-fold, priority hero); compress/resize the 1–6 MB files; kebab-case rename everything; keep one master per screenshot/logo; delete the unused set (§4.3) after confirming with the client.
5. **Accessibility & semantics from the start:** semantic landmarks (`header/main/footer/nav`), one `<h1>` per page, real buttons/links, labelled form fields with `aria-describedby` errors, dialog-pattern modals (Escape, focus trap/return), visible focus rings, meaningful alts (people’s names for team photos), contrast-checked palette on non-animated backgrounds, keyboard-operable nav/cards.
6. **SEO from the start:** per-route title/description, OG/Twitter cards, canonical, `robots.txt` + sitemap, JSON-LD (Organization + LocalBusiness for Nagpur address), prerender/SSR or at minimum content rendered without a timed loader gate (remove the fake loader or make it non-blocking and ≤600 ms, tied to actual readiness).
7. **Harden the contact path:** server-side validation + HTML-escaping, same-origin/CORS restriction, rate-limit + honeypot (CAPTCHA only if spam appears), remove `api/test-env.js`, document env vars (`.env.example`), fix the phone rule, add delivery failure monitoring/alerting. Decide Nodemailer/Gmail vs a transactional provider during implementation — preserve the `EMAIL_*` contract or migrate explicitly.
8. **Hygiene:** delete orphans (§1.4/§8-M2), unused deps (§7.1), the empty `App.css`, duplicate `BlurText.jsx`; fix `anjular.svg` naming + add the missing Angular asset; correct favicon type; real README (setup, env, deploy); rename package from `frontend`.

### 9.3 Preserve / retire summary

| Preserve (re-implement) | Retire / replace |
|---|---|
| 8 routes, contact-form behaviour + mail endpoint contract, social/contact details, 6 service portfolios + outbound proof links (float-ai, devinehomz, Figma, Cloudinary videos), logo + palette equity (`#7057dc` system), all §3.2 copy as starting drafts | Fake 2.4 s loader gating content, triple font links, dual Projects implementations, nested Lenis instances, unused deps/orphan components, placeholder/duplicate portfolio copy, 57 MB unprocessed `public/` dumps, debug `test-env` endpoint |

---

## 10. Proposed implementation structure (proposal only — not implemented)

```
Devronic-Frontend/                  # redesigned codebase (new work, after approval)
├── index.html                      # single font load (subset, preload), per-route meta via router/helmet-equivalent
├── vite.config.ts                  # react plugin, manualChunks (vendor/three/gsap split), image plugin if adopted
├── tailwind.config.*  OR  src/styles/tokens.css   # EITHER real Tailwind OR CSS custom-property tokens — one system, not both
├── public/
│   ├── robots.txt  sitemap.xml (generated)  favicon.svg/png (logo master)
│   └── images/                     # kebab-case, processed at build (no raw multi-MB originals)
├── api/
│   └── send-email.ts               # hardened: validation, escaping, rate-limit hook, env via documented contract
└── src/
    ├── main.tsx                    # root render (no fake-loader gate; optional ≤600 ms readiness fade)
    ├── app/
    │   ├── App.tsx                 # <BrowserRouter> + <ScrollRestoration/>-equivalent + layout shell
    │   ├── routes.tsx              # 8 routes + catch-all 404; lazy() per service page
    │   └── providers/              # single smooth-scroll provider (Lenis+ScrollTrigger sync) with reduced-motion bypass
    ├── components/
    │   ├── layout/                 # Header (nav + mobile menu, aria), Footer, Container/Section shells
    │   ├── ui/                     # Button, GradientHeading (token colours), Card, Modal (dialog pattern), Marquee, RevealText
    │   ├── sections/               # Hero, About, Services, Projects (ONE implementation), Process, TechStack, Team, Collaborators, Contact
    │   └── effects/                # BackgroundCanvas (lazy three.js OR CSS/canvas-lite fallback), TiltCard — each with reduced-motion/static fallback
    ├── pages/
    │   ├── Home.tsx
    │   ├── ServicesIndex.tsx       # existing /services route, properly linked
    │   └── services/               # Websites, MobileApps, AiMl, GraphicDesign, UiUx, AiVideo — shared PortfolioGrid/Modal, per-service data
    ├── data/
    │   ├── services.ts             # 6 services: copy, icons, detail-page data (single source — kills UiUx duplication)
    │   ├── projects.ts             # 3 projects incl. live links (single source for home + /websites)
    │   ├── team.ts  collaborators.ts  techStack.ts  socials.ts
    └── lib/                         # cn(), validation schema shared client/server, analytics hook (if approved)
```

**Phasing suggestion:** (1) foundations — tokens, layout, header/footer with fixed anchors, router + scroll restoration, content data files migrated verbatim from §3; (2) home sections with the single Projects implementation and one smooth-scroll system; (3) six service pages on the shared portfolio shell with corrected unique data; (4) contact hardening + legal pages; (5) performance pass (splitting, images, fonts), a11y/SEO pass, visual QA at 360/768/1024/1440 (incl. the old 481–600 px dead zone), then cutover with redirects for any renamed asset URLs.

**Open questions for the client before implementation:** confirm Team/Collaborators should go live; provide testimonials, project metrics/results and the SaaS live link; confirm Figma links may stay public; supply Privacy/Terms copy; choose blue-vs-purple brand direction; confirm mail recipient + whether Gmail/Nodemailer stays.

---

## Appendix A — File inventory (verified counts)

- `src`: 69 files (36 `.jsx`, 32 `.css`, 1 `.png` logo). Largest code files: `LiquidEther.jsx` 1,204 lines, `SingleProject.jsx` 411, `Footer.jsx` 251, `LandingContact.jsx` 303, `GradualBlur.jsx` 292, `HowWeWork.jsx` 278. `App.css` is 0 bytes.
- `api`: `send-email.js` (69 lines), `test-env.js` (11 lines).
- `public`: 80 files / 57 MB (§4). `src` total ≈506 KB; `node_modules` ≈270 MB (not deployed).
- CSS: 32 files; `!important` used heavily (e.g. Services.mobile 13, LiquidEther 12, mobileProject 12, Projects.css 11); only `tech.css` honours `prefers-reduced-motion`; service-page CSS has almost no breakpoints except Websites/Graphics/Mobile (≤500 px).

## Appendix B — Verification performed (read-only)

- Full-tree listing + line/size inventory of `src`, `api`, `public` (scripts run from outside the repo; no repo file created by tooling).
- Programmatic cross-checks: every `public/` asset tested for references in `src/**` + `index.html` (used/unused in §4); MD5 duplicate detection; colour/font/breakpoint extraction across all CSS; external-URL and anchor/id extraction; import-graph per file.
- `npm run lint` → **fails: 233 problems (230 errors, 3 warnings)** (output sampled; categories in §8-M1).
- `npx vite build --outDir <temp> --emptyOutDir` → **succeeds**; single JS chunk 1,176.67 kB (gzip 354.03 kB), CSS 50.38 kB, with Vite’s >500 kB chunk warning. Build output was written outside the repo; `git status` remained clean apart from this audit document.
- Logo artwork viewed directly (nav/favicon/src variants are the same blue “D” mark, §4.1).
- Limitations: no live-browser visual QA, Lighthouse run, or form-submission test (would require running servers/sending mail) — responsive/perf/a11y findings are code-evidenced and flagged for confirmation during redesign QA.

## Appendix C — External URL quick reference

Fonts `fonts.googleapis.com` (×3 identical) · Socials §5.4 · Portfolio: float-ai.vercel.app, devinehomz.com, worklyftmain.vercel.app · Figma ×4 design files (§5.4) · Videos: 4× `res.cloudinary.com/ds5boznpl/video/upload/…mp4` · Dead data: 3× `images.unsplash.com` URLs in `mobile.jsx` (never rendered).

---

*End of audit. No existing source files were modified, deleted, renamed, or upgraded during this audit. Awaiting the next implementation instruction.*
