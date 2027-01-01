/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    fontFamily: {
      serif: ['var(--font-cmu-serif)', 'ui-serif', 'serif'],
      sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      mono: ['monospace', 'SFMono-Regular', 'ui-monospace'],
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      slate: colors.slate,
      stone: colors.stone,
      black: colors.black,
      white: colors.white,
      gray: colors.gray,
      blue: colors.blue,
      yellow: colors.yellow,
      red: colors.red,
      // Theme-aware colors, defined in app/globals.css
      muted: 'var(--ink-muted)',
      line: 'var(--line)',
      wash: 'var(--wash)',
    },
  },
  plugins: [],
}
