/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7fb',
          100: '#f9e5ef',
          300: '#dc9cb8',
          500: '#b4547f',
          600: '#963867',
          700: '#74274e',
          900: '#2f1724',
        },
        accent: {
          100: '#f8efda',
          300: '#e8c982',
          500: '#c89533',
          600: '#a87822',
        },
        ink: {
          50: '#f6f1f4',
          100: '#e8dde3',
          300: '#b39aa7',
          700: '#54414c',
          900: '#24171f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        couture: '0 24px 70px rgba(47, 23, 36, 0.16)',
      },
    },
  },
  plugins: [],
}
