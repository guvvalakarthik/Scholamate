import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // School theme colors - Dynamic colors using CSS variables
        primary: {
          DEFAULT: 'hsl(var(--primary-h), var(--primary-s), var(--primary-l))',
          50: 'hsl(var(--primary-h), var(--primary-s), 95%)',
          100: 'hsl(var(--primary-h), var(--primary-s), 90%)',
          200: 'hsl(var(--primary-h), var(--primary-s), 80%)',
          300: 'hsl(var(--primary-h), var(--primary-s), 70%)',
          400: 'hsl(var(--primary-h), var(--primary-s), 60%)',
          500: 'hsl(var(--primary-h), var(--primary-s), var(--primary-l))',
          600: 'hsl(var(--primary-h), var(--primary-s), 40%)',
          700: 'hsl(var(--primary-h), var(--primary-s), 30%)',
          800: 'hsl(var(--primary-h), var(--primary-s), 20%)',
          900: 'hsl(var(--primary-h), var(--primary-s), 15%)',
          950: 'hsl(var(--primary-h), var(--primary-s), 10%)',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary-h), var(--secondary-s), var(--secondary-l))',
          50: 'hsl(var(--secondary-h), var(--secondary-s), 95%)',
          100: 'hsl(var(--secondary-h), var(--secondary-s), 90%)',
          200: 'hsl(var(--secondary-h), var(--secondary-s), 80%)',
          300: 'hsl(var(--secondary-h), var(--secondary-s), 70%)',
          400: 'hsl(var(--secondary-h), var(--secondary-s), 60%)',
          500: 'hsl(var(--secondary-h), var(--secondary-s), var(--secondary-l))',
          600: 'hsl(var(--secondary-h), var(--secondary-s), 40%)',
          700: 'hsl(var(--secondary-h), var(--secondary-s), 30%)',
          800: 'hsl(var(--secondary-h), var(--secondary-s), 20%)',
          900: 'hsl(var(--secondary-h), var(--secondary-s), 15%)',
          950: 'hsl(var(--secondary-h), var(--secondary-s), 10%)',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(14, 165, 233, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.8), 0 0 30px rgba(14, 165, 233, 0.6)' },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

