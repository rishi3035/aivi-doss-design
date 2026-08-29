import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#05070E",
        foreground: "#F8FAFC",
        ink: {
          950: "#030408",
          900: "#05070E",
          850: "#090D18",
          800: "#0E1424",
          700: "#182238",
          600: "#263554",
        },
        moss: {
          DEFAULT: "#10B981",
          light: "#34D399",
          glow: "#6EE7B7",
          dark: "#059669",
        },
        cyan: {
          DEFAULT: "#06B6D4",
          glow: "#67E8F9",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          glow: "#C4B5FD",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Sora", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      animation: {
        "aurora-bg": "aurora 20s linear infinite",
        "border-shine": "border-shine 3s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        radar: "radar 4s linear infinite",
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        aurora: {
          "0%": { backgroundPosition: "50% 50%, 50% 50%" },
          "50%": { backgroundPosition: "100% 50%, 0% 50%" },
          "100%": { backgroundPosition: "50% 50%, 50% 50%" },
        },
        "border-shine": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(2deg)" },
        },
        radar: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
