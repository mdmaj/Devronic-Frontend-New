import type { Config } from "tailwindcss";

/**
 * Devronic design tokens (from DEVRONIC_REDESIGN_BLUEPRINT §3).
 * Light theme only: white / very light blue-grey surfaces, deep navy ink,
 * royal + electric blue accents, cyan reserved for gradients on navy/logo moments.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "1.5rem" },
      screens: { "2xl": "1360px" },
    },
    extend: {
      colors: {
        navy: {
          50: "#EEF3F9", 100: "#D9E4F1", 200: "#B3C9E0", 300: "#84A6C9",
          400: "#4F7DB0", 500: "#2A5C94", 600: "#173F71", 700: "#102F57",
          800: "#0A2242", 900: "#07182F", 950: "#040E1D",
        },
        royal: {
          50: "#EEF3FF", 100: "#DAE5FF", 200: "#B7CBFF", 300: "#84A9FF",
          400: "#4C7DFF", 500: "#205EFF", 600: "#0F4ED8", 700: "#0C3FB2",
        },
        electric: { 300: "#66B8FF", 400: "#2E9BFF", 500: "#0A84FF", 600: "#0066E0" },
        cyana: { 300: "#4DD8F0", 400: "#14BFE3", 500: "#06B6D4", 600: "#0891B2" },
        mist: "#F4F7FA", // very light blue-grey secondary surface
        mistdeep: "#EBF1F6",
        ink: "#344A5E", // body text
        muted: "#5E7186",
        line: "#D8E2EC",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sm: "0 1px 2px rgba(7,24,47,.06), 0 1px 3px rgba(7,24,47,.05)",
        md: "0 8px 24px rgba(7,24,47,.08), 0 2px 6px rgba(7,24,47,.05)",
        lg: "0 24px 48px rgba(7,24,47,.12), 0 4px 12px rgba(7,24,47,.06)",
      },
      backgroundImage: {
        brand: "linear-gradient(135deg,#0A2242 0%,#0F4ED8 48%,#0A84FF 76%,#06B6D4 100%)",
        wash: "linear-gradient(180deg,#EEF3FF 0%,#E6F9FE 55%,#FFFFFF 100%)",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-slow": "marquee 46s linear infinite",
        "hero-line": "hero-line 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "hero-fade": "hero-fade 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "hero-line": { from: { transform: "translateY(115%)" }, to: { transform: "translateY(0)" } },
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
