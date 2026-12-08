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
        brand: {
          tan: "#F9F3E8",
          orange: "#DE6D3E",
          black: "#1C1C1C",
          blackHover: "#2F2F2F",
          yellow: "#DFAC45",
          teal: "#47BEAE",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-body)", "sans-serif"],
        accent: ["var(--font-accent)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
