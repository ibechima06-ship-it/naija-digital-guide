/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5fa',
          100: '#dce8f4',
          200: '#c0d6ec',
          300: '#94bbe0',
          400: '#6198d2',
          500: '#3e7ac4',
          600: '#2d5ea9',
          700: '#264c88',
          800: '#213c66',
          900: '#16294a',
          950: '#0e1c34',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
