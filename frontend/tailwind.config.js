/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Coffee theme colors
        coffee: {
          50: '#fdf8f3',
          100: '#f9ede0',
          200: '#f3d9bc',
          300: '#e9be8e',
          400: '#dd9c5d',
          500: '#d4843f',
          600: '#c56d34',
          700: '#a4552d',
          800: '#84462b',
          900: '#6c3b26',
          950: '#3a1d12',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e6',
          300: '#f5e8d3',
          400: '#edd8b5',
          500: '#e3c491',
          600: '#d5aa6a',
          700: '#c18d48',
          800: '#a1733c',
          900: '#835f35',
          950: '#46311b',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e9ebe3',
          200: '#d3d8c7',
          300: '#b4bda3',
          400: '#95a07f',
          500: '#788563',
          600: '#5e6a4d',
          700: '#4a533e',
          800: '#3d4434',
          900: '#353b2e',
          950: '#1a1e16',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
