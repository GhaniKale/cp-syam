/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#173E2A',
          dark: '#0C2336',
          accent: '#FF7300',
        },
        navy: '#0C2336',
        green: '#285943',
        orange: '#FF7300',
      },
      borderRadius: {
        "2xl": "1.5rem",
        "4xl": "2.25rem",
      },
      fontFamily: {
        geist: ["var(--font-geist-sans)", "Inter", "sans-serif"],
      },
      boxShadow: {
        'soft': '0 4px 32px 0 rgba(61,99,97,.11)',
      }
    },
  },
  plugins: [],
};
