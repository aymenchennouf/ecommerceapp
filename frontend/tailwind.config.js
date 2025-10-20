/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'playfair': ['Playfair Display', 'serif'],
      },
      colors: {
        'stripe': {
          50: '#f6f9fc',
          100: '#f0f4f8',
          200: '#dde7ee',
          300: '#c2d3df',
          400: '#98b4c7',
          500: '#7693af',
          600: '#5a7a95',
          700: '#495e6d',
          800: '#3e4b56',
          900: '#0a2540',
          950: '#0a1b2e',
        },
        'stripe-purple': {
          50: '#faf7ff',
          100: '#f4edff',
          200: '#e9ddff',
          300: '#d6c2ff',
          400: '#bb99ff',
          500: '#9966ff',
          600: '#8545ff',
          700: '#7433ff',
          800: '#6022eb',
          900: '#5019c7',
        },
        'stripe-blue': {
          50: '#f0f7ff',
          100: '#e0f0ff',
          200: '#bae2ff',
          300: '#7cc8ff',
          400: '#36abff',
          500: '#0891f0',
          600: '#0073e6',
          700: '#0052cc',
          800: '#0a4ba3',
          900: '#0a2540',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fadeIn': 'fadeIn 0.6s ease-out',
        'slideUp': 'slideUp 0.8s ease-out',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}