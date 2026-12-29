import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F7F5F0',
        paper: '#EFECE5',
        ink: {
          DEFAULT: '#141413',
          muted: '#5B5852',
          soft: '#858077',
        },
        line: '#DFDAD0',
        accent: {
          DEFAULT: '#8A6D4F',
          dark: '#6E553B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        brand: '0.26em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
