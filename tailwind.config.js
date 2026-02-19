/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#F8F4EC',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8D48B',
          dark: '#B8941F',
        },
        floral: {
          DEFAULT: '#8B5E83',
          light: '#A87DA1',
          dark: '#6E4A68',
        },
        luxury: {
          DEFAULT: '#1C1C1C',
          light: '#2D2D2D',
          lighter: '#3D3D3D',
        },
        rose: {
          soft: '#FADADD',
          blush: '#F4C2C2',
          deep: '#C21E56',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
        cursive: ['"Great Vibes"', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'bloom': 'bloom 1.5s ease-out forwards',
        'petal-fall': 'petalFall 8s linear infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(3deg)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        bloom: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' },
        },
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #F8F4EC 50%, #D4AF37 100%)',
        'gradient-floral': 'linear-gradient(135deg, #8B5E83 0%, #FADADD 50%, #8B5E83 100%)',
      },
    },
  },
  plugins: [],
}
