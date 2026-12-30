/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050507',
        graphite: '#101015',
        violet: {
          electric: '#8B5CF6',
          neon: '#A855F7',
        },
        cyber: {
          blue: '#38BDF8',
        },
        pearl: '#F5F5F7',
        mist: '#9494A8',
      },
      fontFamily: {
        display: ['"Anton"', '"Oswald"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
