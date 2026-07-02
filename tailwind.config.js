/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#060D1A', // FIXED dark — cinematic overlays + dark-on-gold text
        page: 'rgb(var(--c-page) / <alpha-value>)', // theme-aware page background
        navy: 'rgb(var(--c-navy) / <alpha-value>)', // theme-aware surfaces
        mist: 'rgb(var(--c-mist) / <alpha-value>)', // theme-aware body text
        fg: 'rgb(var(--c-fg) / <alpha-value>)', // theme-aware heading/strong text
        blue: {
          DEFAULT: '#1D50B5', // royal blue (logo)
          soft: '#4A7FDD',
          deep: '#0C2A6B',
        },
        gold: {
          DEFAULT: '#D4AF37',
          soft: '#E7C868',
          deep: '#B4922A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Jost', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.18em',
      },
      boxShadow: {
        luxe: '0 30px 80px -20px rgba(0,0,0,0.7)',
        glow: '0 0 40px -6px rgba(29,80,181,0.55)',
        gold: '0 0 40px -8px rgba(212,175,55,0.55)',
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.08), 0 20px 60px -20px rgba(0,0,0,0.8)',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(29,80,181,0.18), transparent 60%)',
        'gold-line': 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%,100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
