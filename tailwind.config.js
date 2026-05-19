/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        primary: '#3ecf8e',
        'primary-deep': '#24b47e',
        'primary-soft': '#4ade80',
        canvas: '#ffffff',
        'canvas-soft': '#fafafa',
        'canvas-night': '#1c1c1c',
        'canvas-night-soft': '#202020',
        ink: '#171717',
        'ink-secondary': '#212121',
        'ink-mute': '#707070',
        'ink-mute-2': '#9a9a9a',
        'ink-faint': '#b2b2b2',
        'on-primary': '#171717',
        'on-dark': '#ffffff',
        hairline: '#dfdfdf',
        'hairline-strong': '#c7c7c7',
        'hairline-cool': '#ededed',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        xs: '4px',
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        'level-1': '0 1px 3px rgba(0,0,0,0.06)',
        'level-2': '0 8px 24px rgba(0,0,0,0.08)',
        'level-3': '0 16px 48px rgba(0,0,0,0.12)',
      },
      letterSpacing: {
        'display-xxl': '-0.03em',
        'display-xl': '-0.03em',
        'display-lg': '-0.02em',
        'display-md': '-0.015em',
      },
    },
  },
  plugins: [],
}
