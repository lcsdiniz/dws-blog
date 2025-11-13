// tailwind.config.js
import { defineConfig } from 'tailwindcss'

export default defineConfig({
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    
  ],
  theme: {
    colors: {
      navy: {
        900: '#020318',
        700: '#0B0E3A',
        500: '#2C498A',
      },
      teal: {
        500: '#00BFC1',
        600: '#0095C1',
        700: '#006C6E',
      },
      pink: {
        400: '#EF4C84',
        600: '#8C1038',
        700: '#8C1038',
      },
      blue: {
        400: '#5B7BC1',
        600: '#2C498A',
        700: '#006C8A',
      },
      gray: {
        100: '#F0F0F2',
        200: '#E0E2E6',
        300: '#C0C2C8',
        400: '#9EA0A5',
        500: '#7F8185',
        600: '#5E5F63',
        700: '#202122',
      },
      white: '#FFFFFF',
      black: '#000000',
      transparent: 'transparent',
      current: 'currentColor',
    },
    fontFamily: {
      sans: ['Open Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    },
  },
})
