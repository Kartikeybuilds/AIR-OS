/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // enable dark mode via class
  theme: {
    extend: {
      colors: {
        darkBg: 'var(--bg-color)',
        glassBg: 'var(--glass-bg)',
        glassBorder: 'var(--glass-border)',
        neonGreen: 'var(--neon-green)',
        neonBlue: 'var(--neon-blue)',
        neonPurple: 'var(--neon-purple)',
        neonPink: 'var(--neon-pink)',
        alertRed: 'var(--alert-red)',
        alertYellow: 'var(--alert-yellow)',
        textColor: 'var(--text-color)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
