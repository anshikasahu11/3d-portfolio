/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0A0A14",
  secondary: "#9FA3B8",
  tertiary: "#121220",
  "black-100": "#0E0E1A",
  "black-200": "#070710",
  "white-100": "#F3F1EA",
  accent: "#7A5CFF",
  "accent-alt": "#FF3DA8",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};
