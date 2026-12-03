/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050b1f',
        bg2: '#0a1432',
        ink: '#eaf1ff',
        muted: '#8fa3c7',
        blue: '#1a82ff',
        brand: '#0068e8',
        gold: '#ffc933',
        line: 'rgba(234,241,255,0.12)',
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
