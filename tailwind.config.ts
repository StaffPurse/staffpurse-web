import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neo-brutalism palette
        neo: {
          black: "#0a0a0a",
          white: "#fafafa",
          yellow: "#ffe156",
          pink: "#ff6b9d",
          blue: "#4d96ff",
          green: "#6bcb77",
          orange: "#ff9f43",
          purple: "#c084fc",
          red: "#ff6b6b",
          cyan: "#4ecdc4",
        },
        surface: {
          0: "#0a0a0a",
          1: "#1a1a1a",
          2: "#2a2a2a",
          3: "#3a3a3a",
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        display: ['"Bungee"', '"Space Grotesk"', "sans-serif"],
      },
      boxShadow: {
        neo: "4px 4px 0px 0px #0a0a0a",
        "neo-sm": "2px 2px 0px 0px #0a0a0a",
        "neo-lg": "6px 6px 0px 0px #0a0a0a",
        "neo-xl": "8px 8px 0px 0px #0a0a0a",
        "neo-pink": "4px 4px 0px 0px #ff6b9d",
        "neo-blue": "4px 4px 0px 0px #4d96ff",
        "neo-green": "4px 4px 0px 0px #6bcb77",
        "neo-yellow": "4px 4px 0px 0px #ffe156",
        "neo-purple": "4px 4px 0px 0px #c084fc",
      },
      borderWidth: {
        3: "3px",
        4: "4px",
      },
      animation: {
        "bounce-in": "bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-left": "slideInLeft 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "spin-slow": "spin 8s linear infinite",
        "pulse-neo": "pulseNeo 2s ease-in-out infinite",
        "wiggle": "wiggle 1s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "tilt": "tilt 10s infinite linear",
      },
      keyframes: {
        bounceIn: {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInLeft: {
          "0%": { transform: "translateX(-30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        pulseNeo: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        tilt: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;