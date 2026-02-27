/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-black':   '#0A0A0A',
        'brand-surface': '#111827',
        'brand-border':  '#1F2937',
        'brand-accent':  '#00BFFF',
        'brand-accent2': '#7C3AED',
        'brand-white':   '#F5F5F5',
        'brand-muted':   '#6B7280',
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,191,255,0.12) 0%, transparent 70%)',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up':      'fadeUp 0.6s ease-out forwards',
        'fade-up-slow': 'fadeUp 0.8s ease-out forwards',
        'fade-in':      'fadeIn 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
