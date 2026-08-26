/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        primary: "#d9ff00",
      },
      fontFamily: {
        ui: ['Manrope', 'sans-serif'],
        button: ['Cabin', 'sans-serif'],
        heading: ['Instrument Serif', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        shine: {
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        shine: 'shine 1.5s ease-in-out'
      }
    },
  },
  plugins: [],
}
