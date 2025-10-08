/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'light-bg': '#f4f4f4',
        'dark-bg': '#0b0b0b',
        'light-text': '#111111',
        'dark-text': '#f9f9f9',
        'accent-light': '#007BFF',
        'accent-dark': '#00B8D9',
      },
    },
  },
  plugins: [],
}