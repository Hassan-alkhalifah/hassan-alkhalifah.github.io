/**
 * Tailwind theme is a thin mirror of the design tokens in
 * src/styles/tokens.css — colors reference the CSS variables so there is a
 * single source of truth. To recolor the site, edit tokens.css (see README);
 * you do not need to touch this file. Opacity modifiers (e.g. bg-accent/50)
 * are intentionally not wired here — use the color-mix() helpers in the CSS
 * layer or the `.glow-*` utilities for translucent accents.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: 'var(--bg-void)',
        panel: 'var(--bg-panel)',
        elevated: 'var(--bg-elevated)',
        stroke: 'var(--stroke)',
        primary: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        accent: 'var(--accent)',
        'accent-2': 'var(--accent-2)',
        'accent-3': 'var(--accent-3)',
        success: 'var(--success)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
        arabic: 'var(--font-arabic)',
      },
      backgroundImage: {
        signature:
          'linear-gradient(120deg, var(--accent), var(--accent-2) 55%, var(--accent-3))',
      },
      boxShadow: {
        glow: '0 0 24px color-mix(in srgb, var(--accent) 45%, transparent)',
        'glow-lg': '0 0 60px color-mix(in srgb, var(--accent) 35%, transparent)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.82)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(4px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 1.8s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
};
