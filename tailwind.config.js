export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Nunito', 'Georgia', 'serif'],
        display: ['"Pinyon Script"', 'cursive'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        paper: '0 8px 24px -6px rgba(59, 44, 36, 0.08)',
        card: '0 4px 16px -2px rgba(59, 44, 36, 0.06)',
      },
    },
  },
  plugins: [],
};