import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          50: '#f9f9fb',
          100: '#f0f0f6',
          200: '#e1e1ed',
          300: '#d2d2e4',
          400: '#a3a3c7',
          500: '#7474aa',
          600: '#474766',
          700: '#2a2a3e',
          800: '#1a1a2e',
          900: '#0b0b0f',
          950: '#050507',
        },
        'neon-violet': '#a855f7',
        'neon-cyan': '#06b6d4',
        'electric-purple': '#9333ea',
      },
      backgroundImage: {
        'gradient-obsidian': 'linear-gradient(135deg, #0b0b0f 0%, #1a1a2e 50%, #0b0b0f 100%)',
        'gradient-neon': 'linear-gradient(90deg, #06b6d4, #a855f7, #9333ea)',
      },
      boxShadow: {
        'neon-violet': '0 0 20px rgba(168, 85, 247, 0.5)',
        'neon-cyan': '0 0 20px rgba(6, 182, 212, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config