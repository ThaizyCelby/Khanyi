/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#0F1214',
        slatebed: '#171C20',
        stonebg: '#F6F4EF',
        kmr: '#7A1F1D',
        'kmr-dark': '#5E1614',
        amberforge: '#C98A2E',
      },
    },
  },
  plugins: [],
};

content: [
  "./index.html",
  "./pages/**/*.html",
  "./js/**/*.js",
  "!./js/vendor/**",   // add this line
],