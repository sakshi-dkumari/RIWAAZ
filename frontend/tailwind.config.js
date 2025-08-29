// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'riwaaz-orange': 'rgb(var(--riwaaz-orange) / <alpha-value>)',
      }
    }
  },
  plugins: [],
};
