/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: { 900: '#2A0A1B', 800: '#3A0F26', 700: '#5B1738' },
        blush: { 50: '#FFF7F9', 100: '#FBE9EE', 200: '#F6D3DD', 300: '#EFB8C8' },
        gold: { 400: '#E0BE6A', 500: '#C9A24A', 600: '#A8832F' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(91,23,56,0.12), inset 0 1px 0 rgba(255,255,255,0.65)',
        glassDark: '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
    },
  },
  plugins: [],
}
