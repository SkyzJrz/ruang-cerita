export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Quattrocento"', 'Georgia', 'serif'],
        serif: ['"Quattrocento"', 'Georgia', 'serif'],
        display: ['"Quattrocento"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        an: {
          teal: '#008080',
          tealDark: '#006B6B',
          gold: '#CFB53B',
          goldInk: '#756547',
          goldBorder: '#8A7C58',
          mauve: '#E0B0FF',
          ivory: '#FFFFF0',
          cream: '#FFFDD0',
          olive: '#808000',
          oliveInk: '#4A5200',
          burgundy: '#800020',
          peacock: '#005F9E',
          ink: '#1E2421',
          inkMuted: '#525A55',
        },
      },
      boxShadow: {
        paper: '0 2px 12px rgba(30, 36, 33, 0.06)',
        card: '0 2px 12px rgba(30, 36, 33, 0.06)',
        lift: '0 10px 26px -6px rgba(0, 128, 128, 0.14)',
      },
    },
  },
  plugins: [],
};
