/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        noir: "#111111",
        ivory: "#f8f4ec",
        champagne: "#d6b98c",
        mist: "#e6e6e6",
        slate: "#6f6f6f",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        luxe: "0 25px 60px rgba(17, 17, 17, 0.15)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(120deg, rgba(17,17,17,0.82) 0%, rgba(17,17,17,0.48) 42%, rgba(17,17,17,0.12) 100%)",
      },
    },
  },
  plugins: [],
}
