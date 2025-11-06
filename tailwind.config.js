/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#FFD6E8',
          purple: '#E6D9FF',
          blue: '#D9E8FF',
          green: '#D9FFE8',
          yellow: '#FFF5D9',
          peach: '#FFE6D9',
        }
      }
    },
  },
  plugins: [],
}
