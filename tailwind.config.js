/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E8B4B8',
        secondary: '#FDF8F5',
        accent: '#8B6914',
      },
    },
  },
  plugins: [],
}
