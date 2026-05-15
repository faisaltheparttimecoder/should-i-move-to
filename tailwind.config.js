/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                bg: {
                    DEFAULT: '#09090b',
                    card: '#111113',
                    elevated: '#18181b',
                    hover: '#1f1f23',
                },
                surface: {
                    DEFAULT: '#27272a',
                    light: '#3f3f46',
                    lighter: '#52525b',
                },
                text: {
                    DEFAULT: '#fafafa',
                    secondary: '#a1a1aa',
                    muted: '#71717a',
                },
                accent: {
                    DEFAULT: '#6ee7b7',
                    dim: '#34d399',
                    glow: 'rgba(110,231,183,0.12)',
                },
                negative: {
                    DEFAULT: '#fca5a5',
                    dim: '#f87171',
                    glow: 'rgba(252,165,165,0.12)',
                },
                amber: {
                    DEFAULT: '#fbbf24',
                    dim: '#f59e0b',
                },
                purple: {
                    DEFAULT: '#c4b5fd',
                    dim: '#a78bfa',
                },
            },
            fontFamily: {
                display: ['Fraunces', 'Georgia', 'serif'],
                body: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'glow-accent':
                    'radial-gradient(ellipse at center, rgba(110,231,183,0.08) 0%, transparent 70%)',
                'glow-negative':
                    'radial-gradient(ellipse at center, rgba(252,165,165,0.08) 0%, transparent 70%)',
                'grid-pattern':
                    'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            },
            backgroundSize: {
                grid: '40px 40px',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'slide-up': 'slideUp 0.5s ease-out forwards',
                count: 'count 0.4s ease-out',
                'glow-pulse': 'glowPulse 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                glowPulse: {
                    '0%, 100%': { opacity: '0.4' },
                    '50%': { opacity: '0.8' },
                },
            },
        },
    },
    plugins: [],
};
