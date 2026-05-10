/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff9500',
          50: '#fff8f0',
          100: '#ffedd6',
          200: '#ffdbad',
          300: '#ffc984',
          400: '#ffb75c',
          500: '#ff9500',
          600: '#e68500',
          700: '#b36a00',
          800: '#814f00',
          900: '#4e3400',
        },
        amber: {
          DEFAULT: '#ff9500',
          50: '#fff8f0',
          100: '#ffedd6',
          200: '#ffdbad',
          300: '#ffc984',
          400: '#ffb75c',
          500: '#ff9500',
          600: '#e68500',
          700: '#b36a00',
          800: '#814f00',
          900: '#4e3400',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
