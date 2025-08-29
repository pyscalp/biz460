/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B', // Soft Red/Rose
        secondary: '#FFD1DC', // Light Pink
        accent: '#FFC3A0', // Peach/Coral
        dark: '#333333', // Dark Grey for text
        light: '#FDFDFD', // Off-white/Cream for background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Using Inter as a common clean sans-serif
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}