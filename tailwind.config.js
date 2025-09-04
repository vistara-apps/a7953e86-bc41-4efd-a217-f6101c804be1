/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(230, 30%, 95%)',
        accent: 'hsl(180, 60%, 45%)',
        primary: 'hsl(240, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(240, 15%, 8%)',
          surface: 'hsl(240, 15%, 12%)',
          border: 'hsl(240, 15%, 20%)',
          text: 'hsl(0, 0%, 95%)',
          muted: 'hsl(0, 0%, 70%)'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px'
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)'
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-in-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(147, 51, 234, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(147, 51, 234, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}
