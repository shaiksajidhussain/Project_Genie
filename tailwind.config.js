/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0A0A0A',
        'dark-light': '#1A1A1A',
        'dark-border': '#2A2A2A',
      },
    },
  },
  plugins: [],
}
