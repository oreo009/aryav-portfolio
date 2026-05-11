/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#11131A',
        panel: '#161B24',
        border: '#232B3D',
        glow: '#58B5FF',
        accent: '#6FD7FF',
        accentSoft: '#1E3D60',
      },
      boxShadow: {
        soft: '0 30px 80px rgba(0, 0, 0, 0.25)',
        glow: '0 0 38px rgba(80, 190, 255, 0.07)',
      },
      backgroundImage: {
        subtle: 'radial-gradient(circle at top left, rgba(96, 135, 189, 0.06), transparent 30%), radial-gradient(circle at 80% 15%, rgba(97, 205, 255, 0.045), transparent 28%), radial-gradient(circle at 20% 90%, rgba(255, 255, 255, 0.04), transparent 20%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
