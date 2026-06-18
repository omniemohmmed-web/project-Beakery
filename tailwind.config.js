/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'cinzel': ['Cinzel', 'serif'],
        'dmsans': ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          300: '#fcd34d',
          500: '#eab308',
          700: '#a16207',
          900: '#713f12',
        },
        brown: {
          950: '#1c1917',
          900: '#292524',
        },
        cream: {
          50: '#fefce8',
          100: '#fef9c3',
        }
      }
    },
  },
  plugins: [],
}
