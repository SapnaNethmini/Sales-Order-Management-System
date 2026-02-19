/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: "#0f2744", light: "#1a3a6b" },
        blue:    { DEFAULT: "#2563eb", light: "#bfdbfe", pale: "#eff6ff" },
        steel:   "#64748b",
        silver:  "#cbd5e1",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
