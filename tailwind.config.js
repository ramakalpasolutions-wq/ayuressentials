/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fefdf0', 100: '#fdf9d7', 200: '#fbf0a9', 300: '#f8e271',
          400: '#f4cc35', 500: '#e8b412', 600: '#c98d0a', 700: '#a1680b',
          800: '#855211', 900: '#714414', 950: '#422308',
        },
        forest: {
          50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac',
          400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d',
          800: '#166534', 900: '#14532d', 950: '#052e16',
        },
        earth: {
          50: '#fdf8f0', 100: '#faeedd', 200: '#f3d9b5', 300: '#e9be84',
          400: '#dd9d50', 500: '#d4832e', 600: '#c56a23', 700: '#a4521f',
          800: '#844220', 900: '#6c371d', 950: '#3a1a0c',
        },
        cream: '#FAF6F0',
        parchment: '#F2EBD9',
        bark: '#8B6F47',
        sage: '#7A9E7E',
        saffron: '#F4A620',
        turmeric: '#E8A020',
        neem: '#4A7C59',
        lotus: '#D4688C',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        accent: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'aurora': 'aurora 15s ease infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'particle': 'particle 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-15px) rotate(2deg)' },
          '66%': { transform: 'translateY(-8px) rotate(-2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(232, 180, 18, 0.3)' },
          '50%': { boxShadow: '0 0 50px rgba(232, 180, 18, 0.8)' },
        },
        aurora: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        particle: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.6' },
          '25%': { transform: 'translate(30px, -30px) scale(1.2)', opacity: '1' },
          '50%': { transform: 'translate(-20px, -60px) scale(0.8)', opacity: '0.4' },
          '75%': { transform: 'translate(40px, -20px) scale(1.1)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
