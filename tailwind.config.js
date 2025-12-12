/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        purple: "#6C63FF",
        purple_2: "#5850DD",
        bl: "#252525",
        edit: "#CDCDCD",
        rubbish: "#E50000",
      },
      width: {
        "50w": "50px",
        "500w": "500px",
      },
      height: {
        "50h": "50px",
      },
      translate: {
        "-50%": "-50%",
      },
    },
  },
  plugins: [],
};
