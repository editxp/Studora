/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: { 900: "#0f0d2e", 800: "#1e1b4b" },
        brand: { DEFAULT: "#6366f1", dark: "#4f46e5", purple: "#8b5cf6" },
      },
    },
  },
  plugins: [],
};
