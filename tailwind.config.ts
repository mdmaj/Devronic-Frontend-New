import type { Config } from "tailwindcss";

/**
 * Devronic design tokens (from DEVRONIC_REDESIGN_BLUEPRINT §3).
 * Light + dark themes are driven by semantic CSS variables in globals.css
 * (`:root` = light, `:root.dark` = dark). The raw `navy`/`royal`/`electric`/
 * `cyana` palettes also resolve from CSS variables: they keep their original
 * light values and remap to a graphite ramp in dark mode, so brand gradients,
 * tiles and photo scrims stay monochrome without touching light rendering.
 *
 * Typography: Space Grotesk for headings/display, Inter for body/UI.
 * Sizes, line-heights and letter-spacing live as CSS variables in globals.css
 * and are exposed here as semantic `text-*` utilities consumed by the shared
 * `.type-*` classes.
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "1.5rem" },
      screens: { "2xl": "1360px" },
    },
    extend: {
      colors: {
        // Brand palette (photo scrims, vivid gradient tiles, light-props).
        // Light values are the original brand hexes; dark mode remaps each
        // channel triplet to graphite in globals.css.
        navy: {
          50: "rgb(var(--navy-50) / <alpha-value>)",
          100: "rgb(var(--navy-100) / <alpha-value>)",
          200: "rgb(var(--navy-200) / <alpha-value>)",
          300: "rgb(var(--navy-300) / <alpha-value>)",
          400: "rgb(var(--navy-400) / <alpha-value>)",
          500: "rgb(var(--navy-500) / <alpha-value>)",
          600: "rgb(var(--navy-600) / <alpha-value>)",
          700: "rgb(var(--navy-700) / <alpha-value>)",
          800: "rgb(var(--navy-800) / <alpha-value>)",
          900: "rgb(var(--navy-900) / <alpha-value>)",
          950: "rgb(var(--navy-950) / <alpha-value>)",
        },
        royal: {
          50: "rgb(var(--royal-50) / <alpha-value>)",
          100: "rgb(var(--royal-100) / <alpha-value>)",
          200: "rgb(var(--royal-200) / <alpha-value>)",
          300: "rgb(var(--royal-300) / <alpha-value>)",
          400: "rgb(var(--royal-400) / <alpha-value>)",
          500: "rgb(var(--royal-500) / <alpha-value>)",
          600: "rgb(var(--royal-600) / <alpha-value>)",
          700: "rgb(var(--royal-700) / <alpha-value>)",
        },
        electric: {
          300: "rgb(var(--electric-300) / <alpha-value>)",
          400: "rgb(var(--electric-400) / <alpha-value>)",
          500: "rgb(var(--electric-500) / <alpha-value>)",
          600: "rgb(var(--electric-600) / <alpha-value>)",
        },
        cyana: {
          300: "rgb(var(--cyana-300) / <alpha-value>)",
          400: "rgb(var(--cyana-400) / <alpha-value>)",
          500: "rgb(var(--cyana-500) / <alpha-value>)",
          600: "rgb(var(--cyana-600) / <alpha-value>)",
        },

        // Theme-aware semantic tokens (resolve from globals.css).
        canvas: "rgb(var(--bg-canvas) / <alpha-value>)",
        surface: "rgb(var(--bg-surface) / <alpha-value>)",
        "surface-alt": "rgb(var(--bg-surface-alt) / <alpha-value>)",
        raised: "rgb(var(--bg-surface-raised) / <alpha-value>)",
        mist: "rgb(var(--bg-surface-alt) / <alpha-value>)",
        mistdeep: "rgb(var(--bg-surface-alt-deep) / <alpha-value>)",
        ink: "rgb(var(--text-body) / <alpha-value>)",
        muted: "rgb(var(--text-muted) / <alpha-value>)",
        strong: "rgb(var(--text-strong) / <alpha-value>)",
        faint: "rgb(var(--text-faint) / <alpha-value>)",
        line: "rgb(var(--border-line) / <alpha-value>)",
        hairline: "rgb(var(--border-hairline) / <alpha-value>)",
        "line-strong": "rgb(var(--border-strong) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-hover": "rgb(var(--accent-hover) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        "accent-line": "rgb(var(--accent-line) / <alpha-value>)",
        "accent-mid": "rgb(var(--accent-mid) / <alpha-value>)",
        brand: "rgb(var(--brand-solid) / <alpha-value>)",
        "brand-hover": "rgb(var(--brand-solid-hover) / <alpha-value>)",
        "on-brand": "rgb(var(--on-brand) / <alpha-value>)",
        primary: "rgb(var(--primary) / <alpha-value>)",
        "primary-hover": "rgb(var(--primary-hover) / <alpha-value>)",
        "on-primary": "rgb(var(--on-primary) / <alpha-value>)",
        highlight: "rgb(var(--accent-cyan) / <alpha-value>)",
        ghost: "rgb(var(--ghost) / <alpha-value>)",
        wordmark: "rgb(var(--wordmark) / <alpha-value>)",
        success: "rgb(var(--success-text) / <alpha-value>)",
        "success-bg": "rgb(var(--success-bg) / <alpha-value>)",
        danger: "rgb(var(--danger-text) / <alpha-value>)",
        "danger-bg": "rgb(var(--danger-bg) / <alpha-value>)",
        "danger-line": "rgb(var(--danger-line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        // Semantic scale — values resolve from globals.css :root tokens.
        hero: ["var(--fs-hero)", { lineHeight: "var(--lh-hero)", letterSpacing: "var(--ls-hero)" }],
        h1: ["var(--fs-h1)", { lineHeight: "var(--lh-heading)", letterSpacing: "var(--ls-display)" }],
        h2: ["var(--fs-h2)", { lineHeight: "var(--lh-h2)", letterSpacing: "var(--ls-display)" }],
        h3: ["var(--fs-h3)", { lineHeight: "var(--lh-h3)", letterSpacing: "var(--ls-h3)" }],
        h4: ["var(--fs-h4)", { lineHeight: "var(--lh-h4)", letterSpacing: "var(--ls-h4)" }],
        lead: ["var(--fs-lead)", { lineHeight: "var(--lh-body)" }],
        "body-lg": ["var(--fs-body-lg)", { lineHeight: "var(--lh-body-lg)" }],
        body: ["var(--fs-body)", { lineHeight: "var(--lh-body)" }],
        small: ["var(--fs-small)", { lineHeight: "var(--lh-small)" }],
        label: ["var(--fs-label)", { lineHeight: "var(--lh-label)", letterSpacing: "var(--ls-label)" }],
        meta: ["var(--fs-meta)", { lineHeight: "var(--lh-meta)", letterSpacing: "var(--ls-meta)" }],
        nav: ["var(--fs-nav)", { lineHeight: "var(--lh-ui)" }],
        btn: ["var(--fs-btn)", { lineHeight: "var(--lh-ui)", letterSpacing: "var(--ls-btn)" }],
        "btn-lg": ["var(--fs-btn-lg)", { lineHeight: "var(--lh-ui)", letterSpacing: "var(--ls-btn)" }],
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "var(--shadow-2xl)",
        nav: "var(--shadow-nav)",
        "nav-scrolled": "var(--shadow-nav-scrolled)",
        cta: "var(--shadow-cta)",
        node: "var(--shadow-node)",
        icon: "var(--shadow-icon)",
        figure: "var(--shadow-figure)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, rgb(var(--navy-800)) 0%, rgb(var(--royal-600)) 48%, rgb(var(--electric-500)) 76%, rgb(var(--cyana-500)) 100%)",
        "gradient-wash": "var(--gradient-wash)",
        "gradient-hero": "var(--gradient-hero)",
        "gradient-stage": "var(--gradient-stage)",
        "glow-hero-cyan": "var(--glow-hero-cyan)",
        "glow-hero-royal": "var(--glow-hero-royal)",
        "glow-about": "var(--glow-about)",
        "glow-stage": "var(--glow-stage)",
        "glow-panel": "var(--glow-panel)",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-slow": "marquee 46s linear infinite",
        "hero-line": "hero-line 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "hero-fade": "hero-fade 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "industry-in": "industry-in 0.38s cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "hero-line": { from: { transform: "translateY(115%)" }, to: { transform: "translateY(0)" } },
        "industry-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "hero-fade": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
