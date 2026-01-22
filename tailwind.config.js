/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          navy: '#0A0F1C',
          charcoal: '#111827',
          indigo: '#1E1B4B',
        },
        accent: {
          cyan: '#06B6D4',
          violet: '#8B5CF6',
          amber: '#F59E0B',
        },
        text: {
          primary: '#F3F4F6',
          secondary: '#9CA3AF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'drift': 'drift 20s infinite linear',
        'slow-spin': 'spin 12s linear infinite',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(5%, 5%)' },
          '100%': { transform: 'translate(0, 0)' },
        }
      }
    },
  },
  plugins: [],
}
