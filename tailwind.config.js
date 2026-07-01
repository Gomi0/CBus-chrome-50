/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        spu: '#E91E8C',
        'spu-light': '#fce4f0',
      },
    },
  },
  plugins: [],
}
