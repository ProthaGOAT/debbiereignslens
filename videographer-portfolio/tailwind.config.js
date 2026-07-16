/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <--- ENSURE THIS LINE IS HERE
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        foreground: 'var(--foreground)',
        accent: '#663399',
      },
    },
  },
  plugins: [],
}