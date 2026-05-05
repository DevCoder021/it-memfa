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
        // Charte graphique stricte
        background: "#09090b",
        surface: "rgba(255, 255, 255, 0.03)",
        border: "rgba(255, 255, 255, 0.07)",
        neon: "#ccff00",
        "neon-dim": "rgba(204, 255, 0, 0.12)",
        "text-primary": "rgba(255, 255, 255, 0.88)",
        "text-secondary": "rgba(255, 255, 255, 0.35)",
        accent: {
          blue: "#60a5fa",
          violet: "#a78bfa",
          green: "#4ade80",
          orange: "#fbbf24",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",   // 16px
        "3xl": "1.5rem", // 24px
      },
    },
  },
  plugins: [],
};

export default config;