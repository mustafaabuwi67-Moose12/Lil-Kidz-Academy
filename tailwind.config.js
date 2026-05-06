/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  safelist: [
    // Song card colors used dynamically
    'bg-red-50', 'text-red-600', 'border-red-200',
    'bg-blue-50', 'text-blue-600', 'border-blue-200',
    'bg-purple-50', 'text-purple-600', 'border-purple-200',
    'bg-green-50', 'text-green-600', 'border-green-200',
    'bg-teal-50', 'text-teal-600', 'border-teal-200',
    'bg-orange-50', 'text-orange-600', 'border-orange-200',
    'bg-pink-50', 'text-pink-600', 'border-pink-200',
    'bg-yellow-50', 'text-yellow-600', 'border-yellow-200',
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['var(--font-fredoka)', 'cursive'],
        nunito: ['var(--font-nunito)', 'sans-serif'],
      },
      animation: {
        'float':          'float 4s ease-in-out infinite',
        'float-delayed':  'float 4s ease-in-out 2s infinite',
        'float-slow':     'float 6s ease-in-out 1s infinite',
        'float-slow2':    'float 5s ease-in-out 3s infinite',
        'wave-bar':       'waveBar 0.9s ease-in-out infinite',
        'spin-slow':      'spin 12s linear infinite',
        'bounce-slow':    'bounce 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.45)' },
          '50%':      { transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
