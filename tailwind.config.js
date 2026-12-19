export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#2563EB',
        ink: '#09090B',
        graphite: '#18181B',
        ice: '#F8FAFC',
      },
      fontFamily: {
        display: ['Archivo', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
}
