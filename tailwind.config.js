/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./client/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#04060a',
          900: '#080c14',
          850: '#0e1320',
          800: '#141c2e',
          700: '#1e293b',
          600: '#334155'
        },
        cyber: {
          cyan: '#00f5c4',
          amber: '#ffb800',
          red: '#ff2a5f',
          purple: '#9d4edd',
          blue: '#00b4d8',
          green: '#10b981'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        tactical: ['Chakra Petch', 'Rajdhani', 'sans-serif']
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 245, 196, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 245, 196, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}
