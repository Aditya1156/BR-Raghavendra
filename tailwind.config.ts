import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: "#FF8000",
          light: "#FF9933",
          dark: "#CC6600",
          50: "#FFF2E5",
          100: "#FFE0BF",
          200: "#FFC080",
          300: "#FF9933",
          400: "#FF8000",
          500: "#CC6600",
          600: "#B35900",
          700: "#804000",
          800: "#4D2600",
          900: "#331A00",
        },
        bjpgreen: {
          DEFAULT: "#138808",
          light: "#1AAD0A",
          dark: "#0E6606",
        },
        navy: {
          DEFAULT: "#1a237e",
          light: "#283593",
          dark: "#0d1642",
        },
        gold: {
          DEFAULT: "#F5A623",
          light: "#F7B84E",
          dark: "#D4901E",
        },
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "var(--font-kannada)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "var(--font-kannada)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1" }],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
