/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      animation: {
        'flyAway': 'flyAway 2s ease-out forwards',
      },
      keyframes: {
        flyAway: {
          '0%': { 
            opacity: '1',
            transform: 'rotate(0deg) scale(1)' 
          },
          '50%': { 
            opacity: '0.7',
            transform: 'rotate(360deg) scale(1.2)' 
          },
          '100%': { 
            opacity: '0',
            transform: 'rotate(720deg) scale(0.5) translateY(-200px)' 
          }
        }
      }
    },
  },
  plugins: [],
}