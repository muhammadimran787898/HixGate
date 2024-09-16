/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-coreui-theme="dark"]'],
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Your-Font-Name', 'sans-serif'],
      },
      colors: {
        primary: '#6496F8',
        secondary: '#1269B3',
        tertiary: '#81D0E9',
      },
    },
  },
  plugins: [],
}
