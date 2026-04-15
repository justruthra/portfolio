/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        light: "#fafafa",
        primary: "#ffffff",
        accent: {
          cyan: "#00f3ff",
          purple: "#7000ff",
        }
      },
      fontFamily: {
        orbitron: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scan: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
        glow: {
          '0%': { opacity: 0.5, boxShadow: '0 0 5px #00f3ff' },
          '100%': { opacity: 1, boxShadow: '0 0 20px #00f3ff' },
        }
      }
    },
  },
  plugins: [],
}
