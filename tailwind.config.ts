import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F4EFE6",
        "ivory-dark": "#E8E0D0",
        charcoal: "#1C1814",
        "charcoal-mid": "#2E2820",
        terracotta: "#B85C38",
        "terracotta-dark": "#8B3E22",
        stone: "#7A6E62",
        "stone-light": "#A69E95",
        gold: "#C4975A",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
