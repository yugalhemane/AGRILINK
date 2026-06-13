import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-outfit)', 'sans-serif'],
        outfit: ['var(--font-outfit)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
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
        
        // Stitch Custom Colors mapped to CSS variables
        'outline-variant': 'var(--outline-variant)',
        'on-secondary-container': '#00622e',
        'surface': 'var(--surface-container-low)',
        'secondary-container': 'hsl(var(--accent))',
        'primary-fixed-dim': '#68dba9',
        'surface-dim': 'hsl(var(--background))',
        'tertiary-container': '#8083ff',
        'on-primary': 'hsl(var(--primary-foreground))',
        'on-error': '#690005',
        'tertiary-fixed': '#e1e0ff',
        'tertiary-fixed-dim': '#c0c1ff',
        'secondary-fixed-dim': '#00e475',
        'on-surface-variant': 'var(--on-surface-variant)',
        'inverse-surface': 'var(--on-surface)',
        'on-secondary-fixed-variant': '#005226',
        'on-secondary-fixed': '#00210b',
        'error-container': '#93000a',
        'surface-bright': 'var(--surface-bright)',
        'on-background': 'var(--on-surface)',
        'primary-fixed': '#85f8c4',
        'inverse-on-surface': '#2d303a',
        'on-surface': 'var(--on-surface)',
        'on-primary-fixed-variant': '#005137',
        'error': '#ffb4ab',
        'surface-container-highest': 'var(--surface-container-highest)',
        'on-tertiary-container': '#0d0096',
        'on-tertiary-fixed-variant': '#2f2ebe',
        'on-primary-container': '#00311f',
        'tertiary': '#c0c1ff',
        'primary-container': '#25a475',
        'surface-tint': '#68dba9',
        'surface-container-high': 'var(--surface-container-high)',
        'on-secondary': '#003918',
        'on-error-container': '#ffdad6',
        'inverse-primary': '#006c4a',
        'secondary-fixed': '#62ff96',
        'surface-container-lowest': 'var(--surface-container-lowest)',
        'outline': 'var(--outline)',
        'on-primary-fixed': '#002114',
        'on-tertiary': '#1000a9',
        'surface-container': 'var(--surface-container)',
        'surface-container-low': 'var(--surface-container-low)',
        'surface-variant': 'var(--surface-container-high)',
        'on-tertiary-fixed': '#07006c',
        
        chart: {
          '1': '#68dba9',
          '2': '#7dffa2',
          '3': '#c0c1ff',
          '4': '#8083ff',
          '5': '#ffb4ab',
        },
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
