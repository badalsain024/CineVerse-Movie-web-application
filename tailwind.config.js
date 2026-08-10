/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0B0B0F', // background
          raised: '#111117',
          card: '#15151D',
        },
        primary: {
          DEFAULT: '#E50914',
          dim: '#B00610',
          glow: 'rgba(229, 9, 20, 0.35)',
        },
        secondary: '#1A1A2E',
        accent: {
          DEFAULT: '#FFD369',
          dim: '#D9A94E',
        },
        ink: {
          DEFAULT: '#F4F4F6',
          muted: '#A0A0AC',
          faint: '#6B6B78',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
        'vignette': 'radial-gradient(120% 100% at 50% 0%, transparent 40%, #0B0B0F 100%)',
        'reel-gradient': 'linear-gradient(180deg, rgba(11,11,15,0) 0%, #0B0B0F 90%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(229, 9, 20, 0.55)',
        'glow-gold': '0 0 30px -6px rgba(255, 211, 105, 0.45)',
        card: '0 8px 30px -12px rgba(0,0,0,0.6)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-450px 0' },
          '100%': { backgroundPosition: '450px 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s linear infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
