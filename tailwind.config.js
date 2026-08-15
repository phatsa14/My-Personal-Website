/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#102033',
        night: '#07111f',
        ocean: '#155e75',
        signal: '#2563eb',
        mint: '#14b8a6',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.10)',
        glow: '0 18px 60px rgba(37, 99, 235, 0.22)',
      },
    },
  },
  plugins: [],
};
