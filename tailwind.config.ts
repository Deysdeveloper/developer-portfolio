import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './lib/**/*.{ts,tsx,js,jsx}',
    './providers/**/*.{ts,tsx,js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand accent (mode-invariant)
        'primary-container': '#4D8EFF',
        // Material design tokens
        primary: '#ADC6FF',
        secondary: '#D0BCFF',
        tertiary: '#C0C1FF',
        'surface-container': '#1A1F30',
        'surface-container-high': '#25293A',
        'surface-container-highest': '#2F3446',
        'surface-container-lowest': '#080D1D',
        'outline-variant': '#424754',
      },
      fontFamily: {
        grotesk: ['var(--font-space-grotesk)', 'sans-serif'],
        inter:   ['var(--font-inter)', 'sans-serif'],
        mono:    ['var(--font-jetbrains-mono)', 'monospace'],
      },
      spacing: {
        'space-xs':     '0.25rem',
        'space-sm':     '0.5rem',
        'space-md':     '1rem',
        'space-lg':     '1.5rem',
        'space-xl':     '2.5rem',
        'gutter':       '1.5rem',
        'gutter-mobile':'1rem',
        'margin':       '3rem',
        'margin-mobile':'1.25rem',
      },
      borderRadius: {
        'DEFAULT': '0.25rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease forwards',
        'fade-in':    'fade-in 0.4s ease forwards',
      },
      transitionProperty: {
        'theme': 'background-color, color, border-color, box-shadow, fill',
      },
    },
  },
  plugins: [],
}

export default config
