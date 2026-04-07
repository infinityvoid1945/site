/** Tailwind 配置类型提示 */
export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#0f4d3f',
          ocean: '#1f7a63',
          teal: '#2f9c7f',
          sage: '#86b9a4',
          mist: '#dce9e1',
          sand: '#f2f7f3',
          stone: '#1a2a24',
          gold: '#c7a96b',
        },
      },
      fontFamily: {
        heading: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 48px rgba(31, 122, 99, 0.24)',
        soft: '0 12px 30px rgba(19, 52, 44, 0.12)',
        card: '0 22px 52px rgba(15, 42, 34, 0.16)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(55% 50% at 15% 15%, rgba(47,156,127,0.22) 0%, rgba(47,156,127,0) 60%), radial-gradient(55% 50% at 85% 10%, rgba(15,77,63,0.2) 0%, rgba(15,77,63,0) 60%)',
        'grid-paper':
          'linear-gradient(120deg, rgba(15,77,63,0.08), rgba(15,77,63,0) 50%), radial-gradient(circle at 10% 20%, rgba(199,169,107,0.18), rgba(199,169,107,0) 44%)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0px)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
      animation: {
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        fadeUp: 'fadeUp 0.8s ease-out both',
        fadeIn: 'fadeIn 0.8s ease-out both',
      },
    },
  },
  plugins: [],
}
