/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A192F',
          800: '#172A45',
          700: '#1E293B',
        },
        saffron: {
          500: '#D97706',
          600: '#B45309',
          100: '#FEF3C7',
        }
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Tamil"', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
