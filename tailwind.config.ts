import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        netflix: { red: '#E50914', black: '#141414' },
      },
    },
  },
  plugins: [],
}

export default config