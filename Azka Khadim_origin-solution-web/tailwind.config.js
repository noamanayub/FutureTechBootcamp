/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        origin: {
          black: '#000000',
          dark: '#0B0F17',
          card: '#121722',
          border: '#232936',
          gray: '#888888',
          lightgray: '#E2E8F0',
          white: '#FFFFFF',
          electric: '#2563EB',
          cyan: '#00C2FF',
          accent: '#38BDF8',
          purple: '#8B5CF6'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'Helvetica Neue', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at top, rgba(0, 194, 255, 0.15), rgba(11, 15, 23, 1))',
        'cyan-purple-gradient': 'linear-gradient(90deg, #00C2FF 0%, #2563EB 50%, #8B5CF6 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(18, 23, 34, 0.8) 0%, rgba(11, 15, 23, 0.95) 100%)'
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 194, 255, 0.3)',
        'glow-electric': '0 0 25px -5px rgba(37, 99, 235, 0.3)',
        'glow-white': '0 0 20px -5px rgba(255, 255, 255, 0.15)'
      }
    },
  },
  plugins: [],
}
