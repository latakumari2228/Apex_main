/** Tailwind theme = the Apex design tokens from src/styles/base.css. */
export default {
  // Only the home page uses this config (the other two pages
  // use their own CSS), so only scan home files: keeps the home CSS as small as possible.
  content: ['./index.html', './src/App.jsx', './src/components/**/*.jsx', './src/lib/**/*.js', './src/data/**/*.js'],
  // Preflight is off so the original design renders exactly as before
  // (base.css already sets the resets it needs).
  corePlugins: { preflight: false },
  // .fixed and .sticky are state/section class names in this design, so never turn them into utilities.
  blocklist: ['fixed', 'sticky'],
  theme: {
    // Mobile-first breakpoints of the Apex design (plain class = phone, then step up).
    screens: { sm: '601px', md: '701px', md2: '801px', lg: '901px', xl: '981px' },
    extend: {
      colors: {
        blue: { DEFAULT: '#255DC8', hover: '#2A68DC', deep: '#1B4AA6', bright: '#4C84EE' },
        sky: '#8FB0FF',
        ink: { DEFAULT: '#0B0D12', 2: '#131824', 3: '#1B2130' },
        mist: '#F8F9FF',
        line: { DEFAULT: '#E2E6F2', dark: 'rgba(255,255,255,.1)' },
        slate: { DEFAULT: '#5B6275', 2: '#98A1B8' },
        haze: '#C9D1E4',
        lime: '#C6FF3D',
        red: '#E5484D',
        hook: '#FF5A36',
        hh: '#FF5A36',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      maxWidth: { wrap: '1200px' },
      transitionTimingFunction: { reveal: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
  plugins: [],
};
