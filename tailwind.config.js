/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef5ff',
          100: '#d9e8ff',
          200: '#bcd6ff',
          300: '#8ebbff',
          400: '#5994ff',
          500: '#316dff',
          600: '#1a4cf5',
          700: '#1539e1',
          800: '#182fb6',
          900: '#1a2d8f',
        },
      },
    },
  },
  plugins: [],
}
