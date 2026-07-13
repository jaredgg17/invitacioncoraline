/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#e8ff00',
        muted: '#999999',
        border: '#e5e5e5',
        'bg-alt': '#f5f5f5',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heavy: ['Anton', 'sans-serif'], // condensada ultra-pesada (nombre hero)
        serif: ['"PT Serif"', 'serif'], // serif editorial (subtítulo)
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
