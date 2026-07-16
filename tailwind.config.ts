import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        paper: "var(--color-paper)",
        hero: {
          base: "var(--color-hero-base)",
          accent: "var(--color-hero-accent)",
          type: "var(--color-hero-type)",
        },
        statement: {
          base: "var(--color-statement-base)",
          accent: "var(--color-statement-accent)",
          type: "var(--color-statement-type)",
        },
        showcase: {
          base: "var(--color-showcase-base)",
          accent: "var(--color-showcase-accent)",
          type: "var(--color-showcase-type)",
        },
        values: {
          base: "var(--color-values-base)",
          accent: "var(--color-values-accent)",
          type: "var(--color-values-type)",
        },
        closing: {
          base: "var(--color-closing-base)",
          accent: "var(--color-closing-accent)",
          type: "var(--color-closing-type)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        display: ["var(--fs-display)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
        h1: ["var(--fs-h1)", { lineHeight: "1.05" }],
        h2: ["var(--fs-h2)", { lineHeight: "1.05" }],
        "body-lg": ["var(--fs-body-lg)", { lineHeight: "1.4" }],
        label: ["var(--fs-label)", { lineHeight: "1.2", letterSpacing: "0.08em" }],
      },
    },
  },
  plugins: [],
} satisfies Config;
