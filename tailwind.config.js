/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand: sage → deep emerald, medical-clean
        brand: {
          50: '#f0f7f3',
          100: '#dbece2',
          200: '#b9d9c8',
          300: '#8dbfa6',
          400: '#5e9c87', // primary sage (from original site)
          500: '#427d6a',
          600: '#326354',
          700: '#2a4f44',
          800: '#244038',
          900: '#1f3530',
          950: '#0f1d1a',
        },
        ink: {
          DEFAULT: '#14201c',
          soft: '#42514b',
          muted: '#7a8a83',
        },
        cream: '#f8faf8',
        sand: '#eef3ef',

        /* ── DA v2 (mip_da_v2.html) ─────────────────────────────
           Extracted 1:1 from the artifact's :root CSS variables.
           Renamed to avoid clashing with Tailwind's built-in
           `stone` / `slate` scales. */
        graphite: {
          DEFAULT: '#2C2D2E', // --stone
          mid: '#4A4D52', // --stone-mid
          light: '#6E7278', // --stone-light
        },
        sage: {
          DEFAULT: '#4A7C6F', // --sage
          dark: '#3A6459', // --sage-dark
          mid: '#C2D9D4', // --sage-mid
          light: '#EEF4F2', // --sage-light
          pale: '#A8CCBE', // accent on dark backgrounds
        },
        steel: {
          DEFAULT: '#3D5A73', // --slate
          mid: '#B8CCDB', // --slate-mid
          light: '#EBF0F5', // --slate-light
        },
        warm: '#FAFAF8', // --warm-white
        offw: '#F4F3F0', // --off-white
        line: {
          DEFAULT: '#E2E1DC', // --border
          soft: '#EDECEA', // --border-soft
        },
        amber: { bg: '#FDF6E7', text: '#7A5A1A' },
        clay: { bg: '#FDF0EE', text: '#7A2E22' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // DA v2 UI stack (Segoe UI kept as the artifact's fallback chain)
        ui: ['"Plus Jakarta Sans"', '"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        da: '10px', // --radius
        'da-lg': '16px', // --radius-lg
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      maxWidth: {
        da: '1060px', // .container from DA v2
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20,32,28,.04), 0 8px 24px rgba(20,32,28,.06)',
        lift: '0 12px 40px -12px rgba(42,79,68,.28)',
        glow: '0 0 0 1px rgba(94,156,135,.18), 0 18px 50px -18px rgba(42,79,68,.45)',
        // DA v2 elevation scale
        'da-xs': '0 1px 4px rgba(44,45,46,.07)',
        'da-sm': '0 2px 12px rgba(44,45,46,.08)',
        'da-md': '0 6px 28px rgba(44,45,46,.11)',
        'da-lg': '0 12px 48px rgba(44,45,46,.15)',
      },
      backgroundImage: {
        'mesh-brand':
          'radial-gradient(60% 60% at 15% 10%, rgba(141,191,166,.55) 0%, transparent 60%), radial-gradient(50% 50% at 95% 0%, rgba(94,156,135,.45) 0%, transparent 55%), radial-gradient(70% 70% at 80% 100%, rgba(219,236,226,.6) 0%, transparent 60%)',
        'grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
