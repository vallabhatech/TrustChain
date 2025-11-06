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
          pink: '#FFD1DC',
          blue: '#AEC6CF',
          purple: '#E0BBE4',
          green: '#C1E1C1',
          yellow: '#FDFD96',
          peach: '#FFCCB6',
        },
      },
    },
  },
  plugins: [],
}
