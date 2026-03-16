/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#7B9669',
        teal: '#6C8480',
        'light-green': '#BAC8B1',
        'dark-green': '#404E3B',
        background: '#E6E6E6'
      },
      fontFamily: {
        russo: ['"Russo One"', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif']
      },
      borderRadius: {
        '2xl': '24px',
        '14': '14px',
        '12': '12px',
        '16': '16px'
      }
    }
  },
  plugins: []
}
