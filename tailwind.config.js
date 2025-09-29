/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#678FBB',
        secondary: '#556478',
        accent: '#F3B21A',
      },
      fontFamily: {
        'ethnocentric': ['Orbitron', 'Inter', 'sans-serif'],
        'ethnocentric-brand': ['Orbitron', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};