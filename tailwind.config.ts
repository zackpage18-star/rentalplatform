
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7d0c8',
          300: '#a3b2a5',
          400: '#7a8c7d',
          500: '#5d7061',
          600: '#485a4c',
          700: '#3c4a3f',
          800: '#323b35',
          900: '#2a322d',
        },
        cream: {
          50: '#fefefe',
          100: '#fdfcfb',
          200: '#faf7f3',
          300: '#f5f0e8',
          400: '#ece3d5',
          500: '#dfd2bd',
          600: '#c9b79a',
          700: '#b39b7a',
          800: '#9c845f',
          900: '#856f4d',
        },
        blush: {
          50: '#fef7f7',
          100: '#fdeced',
          200: '#fad7d9',
          300: '#f5b5b8',
          400: '#ed8891',
          500: '#e15d6b',
          600: '#cc4451',
          700: '#ab3441',
          800: '#902d3a',
          900: '#7c2a36',
        },
        dusty: {
          50: '#f8f6f6',
          100: '#f0ebeb',
          200: '#e3dadb',
          300: '#d0c0c2',
          400: '#b79ea1',
          500: '#a08084',
          600: '#8a676b',
          700: '#725456',
          800: '#5f484a',
          900: '#523f41',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradientShift 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'sway': 'sway 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
        sway: {
          '0%': { transform: 'translateX(0px) rotate(0deg)' },
          '33%': { transform: 'translateX(10px) rotate(1deg)' },
          '66%': { transform: 'translateX(-10px) rotate(-1deg)' },
          '100%': { transform: 'translateX(0px) rotate(0deg)' },
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
