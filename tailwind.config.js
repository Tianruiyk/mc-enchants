/** @type {import('tailwindcss').Config} */
export default {
  content: ['./client/index.html', './client/src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#161616',
        panel: '#1e1e1f',
        card: '#242423',
        line: '#3a3a38',
        grass: '#3c8527',
        grassbright: '#5fd75f',
        fog: '#b1b1b1',
        gilded: '#deb12d',
      },
      fontFamily: {
        pixel: ['Silkscreen', 'monospace'],
        mono8: ['VT323', 'monospace'],
        sans: ['"Noto Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
