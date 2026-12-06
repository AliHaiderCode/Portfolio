const defaultTheme = require('tailwindcss/defaultTheme');

// Dark mode follows the system preference, unless the visitor pinned a scheme with the
// header toggle (stored in <meta name="color-scheme">, see public/index.html).
const pinned = (scheme) => `:root:has(> head > meta[name="color-scheme"][content="${scheme}"])`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: [
    'variant',
    [
      `@media (prefers-color-scheme: dark) { &:not(${pinned('light')} *) }`,
      `&:is(${pinned('dark')} *)`,
    ],
  ],
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
