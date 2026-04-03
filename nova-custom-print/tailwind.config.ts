import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f1ff',
          100: '#ebe1ff',
          200: '#d7c0ff',
          300: '#be97ff',
          400: '#a16aff',
          500: '#8744ff',
          600: '#7428f7',
          700: '#631ae0',
          800: '#5318b7',
          900: '#46188f'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(11, 18, 32, 0.10)'
      }
    }
  },
  plugins: []
};

export default config;
