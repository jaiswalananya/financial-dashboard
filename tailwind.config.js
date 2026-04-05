/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        surface: {
          light: '#f7f9fc',
          dark: '#081120',
        },
      },
      boxShadow: {
        glass: '0 24px 80px rgba(15, 23, 42, 0.18)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 16px 48px rgba(56, 189, 248, 0.16)',
        panel: '0 30px 80px rgba(15, 23, 42, 0.22)',
      },
      backgroundImage: {
        'mesh-light':
          'radial-gradient(circle at top left, rgba(125,211,252,0.30), transparent 24%), radial-gradient(circle at 86% 14%, rgba(45,212,191,0.16), transparent 18%), radial-gradient(circle at 50% 110%, rgba(59,130,246,0.11), transparent 24%), linear-gradient(180deg, #f8fbff 0%, #eef3fb 48%, #edf4ff 100%)',
        'mesh-dark':
          'radial-gradient(circle at 18% 12%, rgba(59,130,246,0.10), transparent 20%), radial-gradient(circle at 82% 18%, rgba(15,23,42,0.22), transparent 24%), linear-gradient(180deg, #020617 0%, #020617 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.95' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
