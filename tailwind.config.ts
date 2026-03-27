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
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#E8EDF4",
          100: "#C5D0E3",
          200: "#8EA5C7",
          300: "#567BAB",
          400: "#2E5590",
          500: "#0B1F3A",
          600: "#091929",
          700: "#071318",
          800: "#040C0D",
          900: "#020506",
        },
        gold: {
          DEFAULT: "#C9A84C",
          50: "#FBF5E4",
          100: "#F5E6B8",
          200: "#EDD07A",
          300: "#E0B84A",
          400: "#C9A84C",
          500: "#A88830",
          600: "#7D6424",
          700: "#534218",
          800: "#2A210C",
          900: "#150F06",
        },
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"],
        display: ["Georgia", "ui-serif", "serif"],
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(135deg, #0B1F3A 0%, #1a3a6b 50%, #0B1F3A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
