/** @type {import('tailwindcss').Config} */
module.exports = {
  important: false,
  content: [
    './app/**/*.{js,ts,jsx,tsx,scss,css}',
    './node_modules/@salla.sa/twilight-theme-engine/dist/**/*.js',
    './node_modules/@salla.sa/twilight-components-react/dist/**/*.js',
  ],
  safelist: ['object-contain', 'object-cover'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '16px',
      screens: {
        '2xl': '1280px',
      },
    },
    fontFamily: {
      sans: ['Alexandria', 'var(--font-main)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      primary: ['Alexandria', 'var(--font-main)', 'sans-serif'],
      script: ['Caveat', 'cursive'],
    },
    extend: {
      colors: {
        primary: 'var(--color-primary, #f0660c)',
        'primary-dark': 'var(--color-primary-dark, #d45504)',
        brand: {
          orange: '#f0660c',
          'orange-dark': '#d45504',
          terracotta: '#9a3b12',
          peach: '#e0926a',
          dark: '#1c120d',
          charcoal: '#454545',
          ivory: '#fffff8',
          cream: '#f7f3eb',
          border: '#e8dfd3',
        },
      },
      keyframes: {
        marqueeRtl: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(50%)' },
        },
        marqueeLtr: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'marquee-rtl': 'marqueeRtl 26s linear infinite',
        'marquee-ltr': 'marqueeLtr 26s linear infinite',
      },
    },
  },
  corePlugins: {
    outline: false,
  },
  plugins: [require('@salla.sa/twilight-tailwind-theme'), require('@tailwindcss/forms')],
};
