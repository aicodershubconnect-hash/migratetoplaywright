import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'qa-bg':       '#07070e',
        'qa-bg2':      '#0d0d1a',
        'qa-primary':  '#6c63ff',
        'qa-secondary':'#00d4ff',
        'qa-accent':   '#ff6b9d',
        'qa-accent2':  '#ffbe0b',
        'qa-green':    '#06ffa5',
        'qa-text':     '#f0f0ff',
        'qa-text2':    '#9898b8',
        'qa-text3':    '#5a5a7a',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'grad-1': 'linear-gradient(135deg, #6c63ff 0%, #00d4ff 100%)',
        'grad-2': 'linear-gradient(135deg, #ff6b9d 0%, #6c63ff 100%)',
        'grad-3': 'linear-gradient(135deg, #00d4ff 0%, #6c63ff 60%, #ff6b9d 100%)',
      },
      animation: {
        'float-up':    'floatUp 0.4s ease-out forwards',
        'fade-in':     'fadeIn 0.5s ease-out forwards',
        'ticker':      'ticker 30s linear infinite',
        'blink':       'blink 1.1s step-start infinite',
        'pulse-dot':   'pulseDot 2s ease-in-out infinite',
        'scroll-hint': 'scrollHint 2s ease-in-out infinite',
        'glow-float1': 'glowFloat1 8s ease-in-out infinite',
        'glow-float2': 'glowFloat2 10s ease-in-out infinite',
      },
      keyframes: {
        floatUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        blink: { '50%': { opacity: '0' } },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.5', transform: 'scale(0.7)' },
        },
        scrollHint: {
          '0%':   { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(12px)', opacity: '0' },
        },
        glowFloat1: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%':     { transform: 'translate(40px,30px) scale(1.1)' },
        },
        glowFloat2: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%':     { transform: 'translate(-30px,-40px) scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
