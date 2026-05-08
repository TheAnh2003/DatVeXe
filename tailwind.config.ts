import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10223D",
        ocean: "#0D6EFD",
        cyan: "#13B5C8",
        sand: "#F6EFE7",
        mist: "#F4F7FB",
        accent: "#FF8A3D",
        success: "#12805C",
        danger: "#C9412D"
      },
      boxShadow: {
        soft: "0 20px 70px rgba(16, 34, 61, 0.12)",
        glow: "0 18px 55px rgba(13, 110, 253, 0.18)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)"
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"]
      }
    }
  },
  plugins: []
};

export default config;
