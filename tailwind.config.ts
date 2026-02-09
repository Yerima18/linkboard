import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#F7F7F5",
          100: "#EDEDEA",
          200: "#D9D9D4",
          300: "#B8B8AE",
          400: "#8F8F82",
          500: "#6B6B5E",
          600: "#4A4A3F",
          700: "#33332B",
          800: "#22221C",
          900: "#161612",
          950: "#0B0B09",
        },
        sand: {
          50: "#FDFCFA",
          100: "#FAF8F5",
          200: "#F3F0EB",
          300: "#E8E3DB",
          400: "#D4CCC0",
          500: "#B5AC9E",
        },
        accent: {
          DEFAULT: "#E07A5F",
          light: "#E8957E",
          dark: "#C96A50",
          bg: "rgba(224,122,95,0.08)",
        },
        sea: {
          DEFAULT: "#81B29A",
          light: "#9CC5B2",
          dark: "#6A9C83",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease both",
        "fade-in": "fadeIn 0.4s ease both",
        "slide-up": "slideUp 0.3s ease both",
        "scale-in": "scaleIn 0.3s ease both",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
