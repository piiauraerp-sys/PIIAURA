import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        white: "#F4F5F1",
        black: "#1B203D",
        brand: {
          50: "#F5F6F5",
          100: "#E6E9E5",
          200: "#CBD1C6",
          300: "#B6BEB0",
          400: "#94A18D",
          500: "#1B203D", // Replaced brand primary with the deep navy for buttons
          600: "#161A32",
          700: "#111428",
          800: "#0D0F1F",
          900: "#080A15",
        },
        sage: {
          200: "#C6CEC4", // Primary background
          300: "#B8C1B5", // Secondary surface
        },
        navy: {
          900: "#1B203D",
        },
        accent: {
          500: "#F2C347", // Yellow accent
        }
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        marquee: "marquee 30s linear infinite",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(28, 35, 82, 0.04), 0 1px 2px -1px rgba(28, 35, 82, 0.04)",
        "card-hover":
          "0 10px 25px -5px rgba(47, 128, 237, 0.08), 0 4px 10px -4px rgba(28, 35, 82, 0.04)",
        glow: "0 0 20px rgba(47, 128, 237, 0.35)",
        "soft-panel": "0 12px 40px rgba(28, 35, 82, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
      },
    },
  },
  plugins: [],
};

export default config;
