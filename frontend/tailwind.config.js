/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#1a1a1a',
        muted: '#2a2a2a',
        primary: '#ff6b35',
        accent: '#00ff88',
        'accent-dark': '#00cc6a',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neobrut': '4px 4px 0px 0px #ffffff',
        'neobrut-dark': '4px 4px 0px 0px #000000',
        'neobrut-accent': '4px 4px 0px 0px #00ff88',
        'neobrut-primary': '4px 4px 0px 0px #ff6b35',
      },
    },
  },
  plugins: [],
}
