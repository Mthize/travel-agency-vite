import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-gold': '#D4AF37',
        'travel-gold': '#D4AF37',
        'travel-white': '#FEFEFE',
        brand: {
          black: '#0c0c0c',
          ink: '#171717',
          gold: '#D4AF37',
          coral: '#FF6B35',
          white: '#FEFEFE',
          mist: '#BFC8C2',
          lagoon: '#1FB4B4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['Space Mono', 'monospace'],
      },
      boxShadow: {
        gold: '0 24px 80px rgba(212, 175, 55, 0.28)',
        glass: '0 24px 80px rgba(0, 0, 0, 0.28)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%': { transform: 'translate3d(-2%, 0, 0)' },
          '100%': { transform: 'translate3d(2%, 0, 0)' },
        },
        'bubble-rise': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '35%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-120px)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 14s ease-in-out infinite alternate',
        'bubble-rise': 'bubble-rise 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
