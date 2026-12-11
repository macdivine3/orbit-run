/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tyvek: { DEFAULT: '#F7F7F4', 2: '#EFEFEA' },
        ink: { DEFAULT: '#121212', 2: '#3A3A38', 3: '#6B6B67', 4: '#9A9A95' },
        race: { DEFAULT: '#E5322D', dark: '#B8211D' },
        pin: '#C9CBC6',
        studio: '#E9E9E6',
      },
      fontFamily: {
        bib: ['"Big Shoulders Display Variable"', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
