/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7EAE4',
        blush: '#F8DCD4',
        cream: '#FFF9F5',
        coral: {
          DEFAULT: '#EA5148',
          soft: '#F16C5D',
          deep: '#C93A32',
          tint: '#FDE3DF',
        },
        terracotta: '#D96A54',
        peach: '#F7C5B4',
        espresso: '#29201E',
        cocoa: '#75615A',
        sand: '#E8D2C8',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        sans: ['"Manrope"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        studio: '0 24px 60px -18px rgba(41, 32, 30, 0.14)',
        coral: '0 18px 40px -12px rgba(234, 81, 72, 0.35)',
        pill: '0 10px 30px -10px rgba(41, 32, 30, 0.12)',
      },
    },
  },
  plugins: [],
};
