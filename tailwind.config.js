/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        bg2: 'rgb(var(--c-bg2) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        blue: 'rgb(var(--c-blue) / <alpha-value>)',
        brand: 'rgb(var(--c-brand) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        ongold: '#050b1f',
        line: 'rgb(var(--c-ink) / 0.12)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        serif: ['"Fraunces"', 'serif'],
      },
    },
  },
  plugins: [],
}
