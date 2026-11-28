import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "forest-green": "#1B4332",
        "leaf-green": "#2D6A4F",
        "fresh-sage": "#E8F3EE",
        "pure-ivory": "#FAF8F3",
        "golden-oil": "#D4A017",
        "amber-glow": "#E9C46A",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        tamil: ["'Noto Sans Tamil'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
