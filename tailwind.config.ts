import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F5",
        blush: "#FFE1EC",
        "blush-deep": "#FFC6DC",
        rose: "#FF6FA5",
        "rose-dark": "#E84D89",
        plum: "#4A1942",
        "plum-deep": "#33102E",
        mauve: "#8B5D73",
        gold: "#E8B23D",
        "gold-soft": "#F5D98A",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 50% 0%, rgba(255,111,165,0.18), transparent 60%)",
      },
      boxShadow: {
        card: "0 12px 40px -12px rgba(74,25,66,0.25)",
        "card-hover": "0 20px 55px -12px rgba(232,77,137,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(6deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(-8deg)" },
        },
        blink: {
          "0%, 90%, 100%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.1)" },
        },
        "seal-pop": {
          "0%": { transform: "scale(0.9)" },
          "50%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        blink: "blink 5s ease-in-out infinite",
        "seal-pop": "seal-pop 0.4s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
