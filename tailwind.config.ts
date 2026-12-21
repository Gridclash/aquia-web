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
        obsidian: {
          950: "#090A0D",
          900: "#101218",
          800: "#171B24",
          700: "#232938",
        },
        champagne: {
          100: "#F8F3E8",
          200: "#EFE3C8",
          300: "#DFC99B",
          400: "#C9A96E",
          500: "#B08D50",
        },
        ivory: "#F5F2EC",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
