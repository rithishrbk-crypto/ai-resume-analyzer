/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#05060B',
          900: '#0A0D16',
          850: '#0E1220',
          800: '#131829',
          700: '#1B2138',
        },
        glass: {
          border: 'rgba(148, 163, 255, 0.14)',
          fill: 'rgba(255, 255, 255, 0.035)',
        },
        indigo: {
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
        },
        cyan: {
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
        },
        amber: {
          400: '#FBBF24',
          500: '#F59E0B',
        },
        rose: {
          400: '#FB7185',
          500: '#F43F5E',
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.25), transparent)',
        'aurora':
          'linear-gradient(120deg, #6366F1 0%, #22D3EE 50%, #34D399 100%)',
        'scan-gradient':
          'linear-gradient(180deg, transparent, rgba(103,232,249,0.55), transparent)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(99,102,241,0.25)',
        'glow-cyan': '0 0 40px rgba(34,211,238,0.25)',
        glass: '0 8px 32px rgba(0,0,0,0.35)',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: 0.5 },
          '50%': { opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        scan: 'scan 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
