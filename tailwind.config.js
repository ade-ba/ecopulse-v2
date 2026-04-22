/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif:  ['Playfair Display', 'Georgia', 'serif'],
        sans:   ['IBM Plex Sans', 'sans-serif'],
        mono:   ['Fira Code', 'monospace'],
      },
      colors: {
        // Warm earthy light palette - EXPANDED
        sand: {
          50:  '#fdf8f0',
          100: '#f8edd8',
          200: '#f0d9b0',
          300: '#e3be82',  // Added for scrollbar
          400: '#d4a054',
          500: '#c4862e',
        },
        clay: {
          50:  '#faf5f0',
          100: '#f2e6d8',
          200: '#e4ccb0',
          300: '#cfa882',
          400: '#b8845a',  // Added for label-caps
          500: '#9e6438',  // Added for scrollbar hover
          600: '#7d4c26',
          700: '#5c3518',  // Added for text
        },
        forest: {
          400: '#5a8a5a',
          500: '#3d7a3d',
          600: '#2d6a2d',
          700: '#1e5a1e',
        },
        sky: {
          400: '#5a9abf',
          500: '#3a7fa8',
          600: '#2a6a90',
        },
        ember: {
          400: '#d4704a',
          500: '#c05530',
          600: '#a83e1a',
        },
        // Dark mode palette — EXPANDED
        ink: {
          400: '#5a574e',  // Added for scrollbar hover dark
          500: '#403d36',  // Added for scrollbar dark
          600: '#32302a',  // Added for border dark
          700: '#252320',  // Added for background dark
          800: '#1a1916',
          900: '#0f0e0c',
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'blink':      'blink 2s ease-in-out infinite',
        'shimmer':    'shimmer 1.8s infinite',
        'spin-slow':  'spin 1s linear infinite',
        'slide-down': 'slideDown 0.2s ease forwards',
        'float':      'float 5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp:    { from: { opacity:0, transform:'translateY(18px)' }, to: { opacity:1, transform:'translateY(0)' } },
        fadeIn:    { from: { opacity:0 }, to: { opacity:1 } },
        blink:     { '0%,100%': { opacity:1 }, '50%': { opacity:0.2 } },
        shimmer:   { '0%': { backgroundPosition:'-200% 0' }, '100%': { backgroundPosition:'200% 0' } },
        float:     { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-5px)' } },
        slideDown: { from: { opacity:0, transform:'translateY(-6px)' }, to: { opacity:1, transform:'translateY(0)' } },
      },
      boxShadow: {
        'warm':    '0 4px 24px rgba(180,130,80,0.12)',
        'warm-lg': '0 8px 40px rgba(180,130,80,0.18)',
        'ink':     '0 4px 24px rgba(0,0,0,0.35)',
        'ink-lg':  '0 8px 40px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        'xl':  '14px',
        '2xl': '20px',
        '3xl': '28px',
      },
    },
  },
  plugins: [],
}