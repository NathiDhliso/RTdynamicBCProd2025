/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // One navy family: the brand navy is the ink, everything else is a tint of it.
        navy: {
          DEFAULT: '#0A2342', // text and buttons
          hover: '#1D3E68',
          soft: '#40567A', // secondary text, passes AA on every tint below
          line: '#6A7F9E', // borders of fields and outlined buttons
          rule: '#C3D0E1', // dividing lines
          tint: '#D5E0ED',
          ground: '#E6EDF6', // page background, also baked into the background video
          pale: '#F6F9FC',
        },
        danger: '#A3262B',
      },
      fontFamily: {
        sans: ['"Albert Sans"', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
