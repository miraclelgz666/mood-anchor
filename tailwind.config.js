/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(139, 122, 102, 0.08)',
        glow: '0 8px 32px -4px rgba(139, 154, 125, 0.15)',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        warm: {
          50: '#faf8f5',
          100: '#f5f0ea',
          200: '#ebe4db',
          300: '#ddd3c4',
          400: '#c9b8a3',
          500: '#b8a08a',
          600: '#9e8572',
          700: '#826b5c',
          800: '#6d5a4f',
          900: '#5c4d44',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e3ebe0',
          200: '#c7d8c2',
          300: '#a3bf9c',
          400: '#8b9a7d',
          500: '#6b7f60',
          600: '#53654b',
          700: '#42513d',
          800: '#374233',
          900: '#2f372c',
        },
        coral: {
          50: '#fdf5f3',
          100: '#f9e8e3',
          200: '#f3d0c6',
          300: '#e8b0a0',
          400: '#d4897a',
          500: '#c46d5e',
          600: '#b0544a',
          700: '#92433e',
          800: '#7a3a37',
          900: '#683531',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
