/** @type {import('tailwindcss').Config} */

export default {

  content: [
    './index.html',

    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],

  theme: {
    extend: {

      colors: {

        primary: '#1DB954',

        dark: '#121212',

        sidebar: '#000000',

        card: '#181818'
      },

      fontFamily: {

        sans: [
          'Inter',
          'sans-serif'
        ]
      },

      boxShadow: {

        card:
          '0 4px 12px rgba(0,0,0,.15)'
      }
    }
  },

  plugins: []
}