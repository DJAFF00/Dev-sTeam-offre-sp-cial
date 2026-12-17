import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAFAFA",
        ink: "#0F172A",
        body: "#111827",
        line: "#E5E7EB",
        brand: { DEFAULT: "#7C5CE8", dark: "#5B3DD0", light: "#B7A4FF" },
        tint: "#F5F4FB",
        amber: { DEFAULT: "#F59E0B" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
