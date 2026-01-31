import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        surface: "var(--surface)",
        surface2: "var(--surface-2)",
        border: "var(--border)",
        brand: {
          purple: "var(--brand-purple)",
          blue: "var(--brand-blue)",
          purple2: "var(--brand-purple-2)",
          blue2: "var(--brand-blue-2)",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "subtle-pulse": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "fade-up": "fade-up 600ms ease-out both",
        "subtle-pulse": "subtle-pulse 2.4s ease-in-out infinite",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(168,85,247,0.18), 0 0 0 6px rgba(59,130,246,0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;

