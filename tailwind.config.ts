import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This attaches the font from layout.tsx to Tailwind
        sans: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        // We rely mostly on standard Slate/Rose, but you can override specific brand colors here if needed
        background: "#F3F4F8", // The light grey dashboard background
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        // The custom 'soft' shadow used in globals.css is good, 
        // but we can add a specific 'card' shadow here too if needed.
        soft: "0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 0 3px 0 rgba(0, 0, 0, 0.02)",
      }
    },
  },
  plugins: [],
};
export default config;