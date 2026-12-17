import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        cream: "#F6F4EF",
        "cream-elevated": "#FBF9F5",
        "cream-muted": "#EDE9E0",
        "border-warm": "#E2DDD2",
        "border-strong": "#CFC8B8",
        charcoal: "#141413",
        "charcoal-soft": "#1C1B19",
        "charcoal-card": "#22201D",
        "charcoal-border": "#2F2C27",
        ink: "#171614",
        "ink-muted": "#5C5852",
        // Darkened to meet WCAG AA (4.5:1) on the cream page surfaces.
        "ink-subtle": "#706B62",
        accent: "#D95D39",
        "accent-hover": "#C24E2C",
        "accent-soft": "#F9EAE5",
        sage: "#1E6F50",
        "sage-soft": "#E6F2EC",
        "amber-warm": "#B45309",
        "amber-soft": "#FEF3C7",
        crimson: "#B91C1C",
        "crimson-soft": "#FEE2E2",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
