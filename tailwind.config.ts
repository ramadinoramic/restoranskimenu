import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FAF8F5',
          surface: '#FFFFFF',
          subtle: '#F5F2ED',
          border: '#E8E3DB',
          light: '#F0EBE3',
          ink: '#1C1917',
          secondary: '#57534E',
          muted: '#A8A29E',
          accent: '#C7956D',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['DM Serif Display', 'serif'],
        mono: ['DM Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '12px',
      },
      keyframes: {
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        spin: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        'slide-up': 'slideUp 0.2s ease',
        'fade-in': 'fadeIn 0.15s ease',
      },
    },
  },
  plugins: [],
}

export default config
