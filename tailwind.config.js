/** Tokens mirror .superdesign/design-system.md (single source of truth). */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F5F0', // Warm Alabaster: main background
        navy: '#0D1B2A',      // Deep Ionian Navy: dark sections, footer, overlays
        walnut: '#1E1B18',    // Dark Walnut: primary text
        brass: { DEFAULT: '#B8975A', deep: '#846832' }, // Brushed Brass; deep = brass text on light
        sand: '#E6E0D4',      // Soft Sand: borders, subtle fills
        stone: '#625B51',     // muted body text
        ivory: '#FFFDF9',     // raised cards
        linen: '#EFEAE0',     // alternate section background
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '0', sm: '0', md: '0', lg: '0' },
      transitionTimingFunction: { luxe: 'cubic-bezier(.2,.7,.2,1)' },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
}
