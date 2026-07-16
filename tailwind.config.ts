import type { Config } from "tailwindcss";

/**
 * Macht eine auf "-rgb" endende CSS-Variable (Leerzeichen-getrennte Kanäle)
 * für Tailwinds /Opacity-Modifier nutzbar, z.B. text-hero-type/70.
 * Ein reiner Hex-String in var() reicht dafür nicht – Tailwind muss die
 * Kanäle selbst in rgb(... / <alpha-value>) einsetzen können.
 */
function withOpacity(cssVar: string) {
  return ({ opacityValue }: { opacityValue?: string }) =>
    opacityValue === undefined
      ? `rgb(var(${cssVar}))`
      : `rgb(var(${cssVar}) / ${opacityValue})`;
}

function tone(name: string) {
  return {
    base: withOpacity(`--color-${name}-base-rgb`),
    accent: withOpacity(`--color-${name}-accent-rgb`),
    type: withOpacity(`--color-${name}-type-rgb`),
  };
}

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: withOpacity("--color-ink-rgb"),
        paper: withOpacity("--color-paper-rgb"),
        hero: tone("hero"),
        statement: tone("statement"),
        showcase: tone("showcase"),
        values: tone("values"),
        about: tone("about"),
        closing: tone("closing"),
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
