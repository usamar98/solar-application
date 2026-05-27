import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "oklch(18% 0.035 253)",
        navy: {
          950: "oklch(20% 0.055 253)",
          900: "oklch(25% 0.065 253)",
          800: "oklch(32% 0.075 250)",
          700: "oklch(39% 0.085 247)"
        },
        solar: {
          500: "oklch(78% 0.17 78)",
          400: "oklch(84% 0.16 82)",
          300: "oklch(90% 0.105 86)"
        },
        mint: {
          600: "oklch(54% 0.12 163)",
          500: "oklch(62% 0.12 163)",
          100: "oklch(95% 0.035 163)"
        },
        mist: "oklch(97% 0.006 248)",
        surface: "oklch(99% 0.004 248)",
        line: "oklch(88% 0.012 248)"
      },
      boxShadow: {
        glow: "0 24px 70px -36px oklch(78% 0.17 78 / 0.85)",
        card: "0 24px 70px -46px oklch(18% 0.035 253 / 0.42)"
      },
      fontFamily: {
        sans: [
          "Aptos",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
