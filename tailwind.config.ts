import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        hand: ['Caveat', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        calm: '#B5C9CA',
        warm: '#E8C9A0',
        vitality: '#9BAF8C',
        dusk: '#B8A9C9',
        dawn: '#E8C9C9',
        ink: '#2D2A24',
        paper: '#F5EDE3',
      },
      boxShadow: {
        glow: '0 0 24px rgba(212, 163, 115, 0.55)',
      },
      keyframes: {
        driftClouds: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: '0.9' },
          '100%': { transform: 'translateY(-18px)', opacity: '0' },
        },
      },
      animation: {
        'drift-clouds': 'driftClouds 30s linear infinite alternate',
        'float-up': 'floatUp 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
