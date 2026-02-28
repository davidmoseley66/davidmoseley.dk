/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-black':   '#EEF2F7',   // page / section background (soft blue-gray)
        'brand-surface': '#FFFFFF',   // card / alt-section background (white)
        'brand-border':  '#D1D9E6',   // borders
        'brand-accent':  '#2563EB',   // primary blue accent
        'brand-accent2': '#7C3AED',   // secondary violet
        'brand-white':   '#0F172A',   // primary text (dark on light)
        'brand-muted':   '#64748B',   // secondary / caption text
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.07) 0%, transparent 70%)',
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
