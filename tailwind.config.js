/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fonzy-primary': '#6C63FF',
        'fonzy-secondary': '#FF6584',
        'fonzy-dark': '#1a1a2e',
        'fonzy-light': '#f5f5f5',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}