/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F2EC",
        foreground: "#20211F",
        primary: "#B65F45",
        secondary: "#69705B",
        card: "#FFFFFF",
        border: "#DDD8CF",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
