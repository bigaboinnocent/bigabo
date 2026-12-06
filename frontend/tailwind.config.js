/** @type {import('tailwindcss').Config} */
// Colour names are kept from the original project so every page keeps working,
// but each one now points at a CSS variable that changes between light and dark
// (see src/styles/index.css):
//   ink   = page background      paper = main text
//   amber = brass accent         teal  = olive accent
//   slate = muted text
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: v("ink"),
        panel: v("panel"),
        paper: v("paper"),
        amber: v("amber"),
        teal: v("teal"),
        slate: v("slate"),
      },
      fontFamily: {
        display: ['"Bodoni Moda"', "Georgia", "serif"],
        body: ['"Instrument Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
