/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Mirrors src/constants/theme.ts in the KYNIVA mobile app so the
        // marketing site and the product read as one brand.
        ink: {
          900: '#0B0E16', // page background
          800: '#111827', // card surface
          700: '#1A2035', // raised surface
          600: '#1F2638', // border
        },
        brand: {
          DEFAULT: '#00D4FF',
          dim: 'rgba(0,212,255,0.12)',
          edge: 'rgba(0,212,255,0.30)',
        },
        muted: {
          DEFAULT: '#8B8FA8',
          dark: '#4B5067',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'marquee': 'marquee 38s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
