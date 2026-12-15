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
        serif: ['"Fraunces"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Plus Jakarta Sans"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        cream: "#F5F2EC",
        "cream-elevated": "#FBF9F5",
        "cream-muted": "#EEE9E0",
        "border-warm": "#E6DFD4",
        "border-strong": "#D2C8B9",
        charcoal: "#171614",
        "charcoal-soft": "#201E1B",
        "charcoal-card": "#282521",
        "charcoal-border": "#38332D",
        ink: "#201D19",
        "ink-muted": "#706A61",
        "ink-subtle": "#91897E",
        accent: "#D76543",
        "accent-hover": "#BE5032",
        "accent-soft": "#F8E9E1",
        sage: "#28785A",
        "sage-soft": "#E7F1EB",
        "amber-warm": "#B7792B",
        "amber-soft": "#FBF0D9",
        crimson: "#B64D42",
        "crimson-soft": "#F8E7E3",
      },
      boxShadow: {
        soft: "0 10px 35px rgba(42, 33, 23, .07)",
        float: "0 24px 70px rgba(32, 29, 25, .14)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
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
