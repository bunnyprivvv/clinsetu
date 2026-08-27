/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0f7f6',
          100: '#d9ece9',
          500: '#2f8275',
          600: '#22685d', // MediKiosk Deep Teal Primary
          700: '#1c534b', // MediKiosk Dark Teal Hover
          800: '#153f39',
          900: '#0f172a', // Slate 900
        }
      }
    },
  },
  plugins: [],
}
