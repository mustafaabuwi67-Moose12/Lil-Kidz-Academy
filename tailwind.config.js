/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1B2559',
          soft: '#3D4675',
          deep: '#121A45',
        },
        sunshine: '#FFD84D',
        brand: {
          blue: '#2B7FE0',
          'blue-dark': '#1F63B8',
        },
      },
      fontFamily: {
        fredoka: ['var(--font-fredoka)', 'Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        nunito: ['var(--font-nunito)', 'Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(27, 37, 89, 0.04), 0 8px 24px -12px rgba(27, 37, 89, 0.12)',
        lift: '0 2px 4px rgba(27, 37, 89, 0.05), 0 18px 40px -18px rgba(27, 37, 89, 0.25)',
      },
    },
  },
  plugins: [],
}
