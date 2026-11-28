/** @type {import('tailwindcss').Config} */
module.exports = {
  important: false,
  darkMode: 'class',
  content: [
    'src/views/**/*.twig',
    'src/assets/js/**/*.js',
    'node_modules/@salla.sa/twilight-tailwind-theme/safe-list-css.txt',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-dark': 'var(--color-primary-dark)',
        'primary-light': 'var(--color-primary-light)',
        'primary-reverse': 'var(--color-primary-reverse)',
        brand: {
          orange: 'var(--color-primary, #f0660c)',
          'orange-dark': 'var(--color-primary-dark, #d45504)',
          terracotta: '#9a3b12',
          peach: '#e0926a',
          charcoal: '#454545',
          dark: '#1c120d',
          ivory: '#fffff8',
          cream: '#f7f3eb',
          border: '#e8dfd3',
        },
      },
      fontFamily: {
        sans: ['"Alexandria"', 'var(--font-main)', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 12px 35px -8px rgba(240, 102, 12, 0.35)',
        elevated: '0 20px 50px -15px rgba(28, 18, 13, 0.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
