import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0F3C2E',
          orange: '#FF6A13',
          cream: '#FBF6EE',
          beige: '#F5EFE4',
          dark: '#0C241C'
        }
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        xl: '14px'
      }
    },
  },
  plugins: [],
}

export default config
