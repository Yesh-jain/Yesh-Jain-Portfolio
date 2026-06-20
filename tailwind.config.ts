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
        background: "#000000",
        foreground: "#ffffff",
        surface: "#0a0a0a",
        muted: "#888888",
        border: "rgba(255,255,255,0.08)",
        brandRed: "#ff3333",
        dimRed: "rgba(255, 51, 51, 0.15)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 255, 255, 0.15)",
        "glow-bright": "0 0 30px rgba(255, 255, 255, 0.4)",
        "glow-red": "0 0 25px rgba(255, 51, 51, 0.35)",
        "glow-red-bright": "0 0 40px rgba(255, 51, 51, 0.6)",
      },
    },
  },
  plugins: [],
};
export default config;
