import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-warm': 'var(--bg-surface-warm)',
        ink: 'var(--text-ink)',
        'ink-muted': 'var(--text-muted)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          dark: 'var(--color-primary-dark)',
          soft: 'var(--color-primary-soft)',
        },
        saffron: {
          DEFAULT: 'var(--color-saffron)',
          dark: 'var(--color-saffron-dark)',
          soft: 'var(--color-saffron-soft)',
        },
        verified: {
          DEFAULT: 'var(--color-verified)',
          soft: 'var(--color-verified-soft)',
        },
        conflict: {
          DEFAULT: 'var(--color-conflict)',
          soft: 'var(--color-conflict-soft)',
        },
        llm: {
          DEFAULT: 'var(--color-llm)',
          soft: 'var(--color-llm-soft)',
        },
        rule: {
          DEFAULT: 'var(--color-rule)',
          soft: 'var(--color-rule-soft)',
        },
        border: 'var(--border-subtle)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'Inter', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        sheet: '20px',
      },
      boxShadow: {
        card: '0 2px 6px rgba(15, 23, 42, 0.05), 0 10px 26px -10px rgba(13, 75, 92, 0.12)',
        elevated: '0 8px 24px -6px rgba(13, 75, 92, 0.16), 0 2px 6px rgba(15, 23, 42, 0.06)',
        phone: '0 28px 65px -15px rgba(10, 42, 54, 0.34), 0 8px 20px -6px rgba(15, 23, 42, 0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config;
