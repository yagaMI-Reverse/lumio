import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm near-white paper background + near-black ink
        paper: "#F6F3EC", // warm near-white canvas
        sand: "#EFEAE0", // slightly deeper warm tile
        ink: "#1A1A17", // near-black ink
        mute: "#6B675E", // warm muted text
        line: "#E2DCD0", // hairline borders
        // ONE refined accent — deep forest green
        forest: {
          DEFAULT: "#1F3D2B",
          deep: "#16301F",
          soft: "#2C5238",
          tint: "#E7ECE6",
        },
        clay: "#B4754D", // secondary warm tone for small details
      },
      fontFamily: {
        serif: ['"Fraunces"', "Playfair Display", "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(2.75rem, 7vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "headline": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.04", letterSpacing: "-0.015em" }],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      borderRadius: {
        xl2: "1.5rem",
        xl3: "2rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(26,26,23,0.04), 0 10px 30px rgba(26,26,23,0.06)",
        lift: "0 6px 16px rgba(26,26,23,0.08), 0 20px 50px rgba(26,26,23,0.10)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
