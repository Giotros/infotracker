import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': {
          '500': '#4f46e5', // Main button color
          '600': '#4338ca', // Button hover
        },
        'brand-gray': {
          '500': '#6b7280', // Subtitles
          '900': '#111827', // Headlines
        }
      }
    },
  },
  plugins: [],
}
export default config