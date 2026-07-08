import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#0A0E14",
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#EEF2F7",
          100: "#D7E0EC",
          200: "#AFC1D9",
          300: "#87A2C6",
          400: "#5F83B3",
          500: "#3A649D",
          600: "#1E4374",
          700: "#122E52",
          800: "#0B1F3A",
          900: "#071426",
          950: "#040D19",
        },
        steel: {
          DEFAULT: "#2B5AA0",
          50: "#EEF3FA",
          100: "#D3E0F1",
          200: "#A7C1E3",
          300: "#7BA2D5",
          400: "#4F83C7",
          500: "#2B5AA0",
          600: "#224880",
          700: "#1A3760",
          800: "#112540",
          900: "#091220",
        },
        graphite: {
          50: "#F6F7F8",
          100: "#ECEEF1",
          200: "#DADEE3",
          300: "#B7BFC9",
          400: "#8E99A6",
          500: "#657181",
          600: "#4A5568",
          700: "#374151",
          800: "#242B36",
          900: "#151A21",
        },
        blueprint: "#0E2A4D",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 6vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.2vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 2.8vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      backgroundImage: {
        "grid-fine": "linear-gradient(to right, rgba(11,31,58,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,58,0.06) 1px, transparent 1px)",
        "grid-fine-dark": "linear-gradient(to right, rgba(148,178,214,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,178,214,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
        "grid-sm": "20px 20px",
      },
      maxWidth: {
        content: "1280px",
      },
      animation: {
        "draw-line": "draw-line 1.4s ease forwards",
        "fade-up": "fade-up 0.6s ease forwards",
      },
      keyframes: {
        "draw-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
