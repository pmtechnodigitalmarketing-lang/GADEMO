/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF9F6',
        secondary: '#F0EFEB',
        primary: '#FA255E',
        'accent-gold': '#D4AF37',
        'accent-pink': '#C39EA0',
        'accent-light': '#F8E5E5',
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(to right bottom, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'premium': '0 10px 40px -10px rgba(250, 37, 94, 0.15)',
      },
      backdropFilter: {
        'glass': 'blur(10px)',
      }
    },
  },
  plugins: [],
}
