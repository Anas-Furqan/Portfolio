/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    // One type scale (xs is for the terminal page only):
    // meta 14 · secondary 15 · body 17 · lead 18 · 20 · titles 24 · 40 · 56 · 64 · display 104
    fontSize: {
      xs: ['12px', '1.5'],
      sm: ['14px', '1.5'],
      md: ['15px', '1.55'],
      base: ['17px', '1.6'],
      lg: ['18px', '1.6'],
      xl: ['20px', '1.4'],
      '2xl': ['24px', '1.25'],
      '3xl': ['40px', '1.1'],
      '4xl': ['56px', '1'],
      '5xl': ['64px', '1'],
      '6xl': ['104px', '0.95'],
    },
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        fg: 'var(--text)',
        muted: 'var(--text-muted)',
        line: 'var(--border)',
        accent: 'var(--accent)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
