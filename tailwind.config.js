/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cb_primary: '#326766',
        cb_accent: '#99CCCC',
        cb_neutral: '#CDCDCC',
        cb_black: '#000000',
        cb_white: '#FFFFFF',
        // Additional semantic colors
        'cb-primary-dark': '#285451',
        'cb-primary-light': '#458886',
        'cb-accent-light': '#B8DDDD',
        'cb-accent-dark': '#7AADAD',
        'cb-cream': '#FFF9F0',
        'cb-ivory': '#FDFCF9',
        'cb-warm-white': '#FFF5E6',
        'cb-teal-50': '#F0F9F8',
        'cb-teal-100': '#D7ECE7',
        'cb-teal-200': '#B8DDDD',
        'cb-soft-gray': '#FAFBFC',
        'cb-light-gray': '#F8F9FA',
        // 3-Tone Rhythm System
        'section-white': '#FFFFFF',
        'section-teal': '#F0F9F8',
        'section-cream': '#FFF5E6',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.8rem + 0.375vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.9rem + 0.5vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.625vw, 1.25rem)',
        'fluid-xl': 'clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)',
        'fluid-2xl': 'clamp(1.5rem, 1.3rem + 1vw, 2rem)',
        'fluid-3xl': 'clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem)',
        'fluid-4xl': 'clamp(2.25rem, 1.8rem + 2.25vw, 3rem)',
        'fluid-5xl': 'clamp(3rem, 2.25rem + 3.75vw, 4rem)',
      },
      spacing: {
        'section-sm': 'clamp(2.5rem, 4vw, 4rem)',
        'section-md': 'clamp(4rem, 6vw, 6rem)',
        'section-lg': 'clamp(6rem, 8vw, 8rem)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #F0F9F8 0%, #D7ECE7 30%, #B8DDDD 60%, #99CCCC 100%)',
        'hero-mesh': 'radial-gradient(at 27% 37%, hsla(180, 40%, 70%, 0.3) 0px, transparent 50%), radial-gradient(at 97% 21%, hsla(176, 36%, 48%, 0.2) 0px, transparent 50%), radial-gradient(at 52% 99%, hsla(174, 44%, 76%, 0.3) 0px, transparent 50%), radial-gradient(at 10% 29%, hsla(178, 30%, 39%, 0.2) 0px, transparent 50%), radial-gradient(at 97% 96%, hsla(180, 47%, 66%, 0.3) 0px, transparent 50%), radial-gradient(at 33% 50%, hsla(176, 42%, 56%, 0.2) 0px, transparent 50%), radial-gradient(at 79% 53%, hsla(174, 37%, 71%, 0.3) 0px, transparent 50%)',
        'footer-gradient': 'linear-gradient(135deg, #326766 0%, #458886 50%, #99CCCC 100%)',
        'teal-gradient': 'linear-gradient(135deg, #326766 0%, #99CCCC 100%)',
        'teal-gradient-vibrant': 'linear-gradient(135deg, #285451 0%, #326766 50%, #99CCCC 100%)',
        'accent-gradient': 'linear-gradient(135deg, #99CCCC 0%, #B8DDDD 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(153, 204, 204, 0.05) 0%, rgba(50, 103, 102, 0.05) 100%)',
        'vibrant-mesh': 'radial-gradient(at 0% 0%, hsla(180, 47%, 70%, 0.4) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(176, 42%, 56%, 0.3) 0px, transparent 50%), radial-gradient(at 100% 100%, hsla(174, 44%, 76%, 0.4) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(178, 40%, 61%, 0.3) 0px, transparent 50%)',
        // Hero ambient light effect
        'hero-ambient': 'radial-gradient(ellipse at 50% 20%, rgba(153, 204, 204, 0.15) 0%, transparent 60%)',
        // Subtle depth effects
        'radial-glow': 'radial-gradient(circle at top left, rgba(153, 204, 204, 0.08) 0%, transparent 50%)',
        'grain-texture': 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'2.5\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.05\'/%3E%3C/svg%3E")',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(153, 204, 204, 0.3)',
        'glow-lg': '0 0 40px rgba(153, 204, 204, 0.4)',
        'glow-teal': '0 0 30px rgba(50, 103, 102, 0.3)',
        'soft': '0 2px 20px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 4px 30px rgba(0, 0, 0, 0.12)',
        'colored': '0 10px 40px rgba(153, 204, 204, 0.15)',
        'colored-lg': '0 20px 60px rgba(153, 204, 204, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(153, 204, 204, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(153, 204, 204, 0.5)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '25%': { backgroundPosition: '100% 100%' },
          '50%': { backgroundPosition: '100% 50%' },
          '75%': { backgroundPosition: '0% 0%' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
    },
  },
  plugins: [],
}
