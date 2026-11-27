import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#080F1D",
          surface: "#101B2D",
          card: "#142238",
          cardBorder: "#1E3557",
          primary: "#00D4FF",
          secondary: "#367BFF",
          success: "#16C784",
          warning: "#FFB547",
          emergency: "#F04452",
          text: "#F4F7FB",
          muted: "#A6B4C8",
        },
        light: {
          bg: "#F4F7FB",
          surface: "#FFFFFF",
          card: "#FFFFFF",
          cardBorder: "#E2E8F0",
          text: "#142238",
          muted: "#64748B",
          primary: "#087EAC",
          secondary: "#315EDB",
        }
      },
      boxShadow: {
        neon: "0 0 15px rgba(0, 212, 255, 0.35)",
        emergency: "0 0 20px rgba(240, 68, 82, 0.4)",
      }
    },
  },
  plugins: [],
};
export default config;
