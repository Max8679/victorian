/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.{html,js}"],
  theme: {
    extend: {
      screens: {
        desk: { min: "451px" },
        mob: { max: "450px" },
      },
    },
  },
  plugins: [],
};
