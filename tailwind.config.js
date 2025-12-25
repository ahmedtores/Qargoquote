/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
       colors: {
        customGray: '#9b9b9b', // اللون اللي عايزه
      },
  fontFamily: {
    arabic: ['"Cairo"', 'sans-serif'],
  },
}
  },
  plugins: [],
}

