/** Tokens from .superdesign/design-system.md */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E0C0A',
        surface: '#171411',
        surface2: '#201C17',
        line: 'rgba(214,178,110,0.18)',
        ink: '#F3EDE3',
        muted: '#A89F90',
        gold: { DEFAULT: '#C9A45C', hover: '#E0BE7B' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '0', sm: '0', md: '0', lg: '0' },
      transitionTimingFunction: { luxe: 'cubic-bezier(.2,.7,.2,1)' },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
}
