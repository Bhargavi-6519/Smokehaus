/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F6E9D6',
        charcoal: '#3E2214',
        charcoalLight: '#5a3a28',
        gold: '#F3BE20',
        tomato: '#C1391F',
        olive: '#4C7A2E',
      },
      fontFamily: {
        display: ['Anton', 'Bebas Neue', 'sans-serif'],
        body: ['Poppins', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 15s linear infinite',
        'float-y': 'floatY 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
