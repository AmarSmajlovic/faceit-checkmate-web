import type { Config } from "tailwindcss";

// Palette lifted from FACEIT's own client: neutral charcoal greys (no blue tint),
// one orange. Nothing else competes with it.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        faceit: {
          orange: "#FF5500",
          glow: "#FF7A33",
          dim: "#8A2E00",
        },
        ink: {
          DEFAULT: "#161616",
          900: "#1A1A1A",
          800: "#1F1F1F",
          700: "#262626",
          600: "#303030",
        },
        line: "#2B2B2B",
        win: "#32D35A",
        loss: "#F04A4A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "notif-in": {
          from: { opacity: "0", transform: "translateX(24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        stamp: {
          "0%": { opacity: "0", transform: "rotate(-8deg) scale(1.6)" },
          "70%": { opacity: "1", transform: "rotate(-8deg) scale(0.96)" },
          "100%": { opacity: "1", transform: "rotate(-8deg) scale(1)" },
        },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "tab-pop": {
          from: { opacity: "0", transform: "translateY(24px) scale(0.94)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        scan: {
          from: { left: "-33%" },
          to: { left: "100%" },
        },
        "room-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "notif-in": "notif-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1) both",
        stamp: "stamp 380ms cubic-bezier(0.3, 1.4, 0.5, 1) 250ms both",
        "room-in": "room-in 320ms ease-out both",
        "fade-in": "fade-in 200ms ease-out both",
        "tab-pop": "tab-pop 380ms cubic-bezier(0.2, 0.9, 0.3, 1) both",
        scan: "scan 220ms linear both",
      },
    },
  },
  plugins: [],
};

export default config;
