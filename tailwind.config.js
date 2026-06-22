/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF5D8F',
        secondary: '#FFEAF1',
        brandBg: '#FFFDFC',
        surface: '#FFFFFF',
        brandText: '#1A1A1A',
        accent: '#FF7AA2',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        bengali: ['"Hind Siliguri"', 'sans-serif'],
        script: ['Allura', 'cursive'],
      }
    },
  },
  plugins: [],
}
