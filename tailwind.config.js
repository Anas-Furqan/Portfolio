/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    // One type scale (xs is for the terminal page only):
    // meta 14 · secondary 15 · body 15–17 · lead 16–18 · 17–20 · titles 20–24 · 32–40 · 56 · 40–64 · display 104
    // (fluid clamps keep each section inside one laptop screen)
    fontSize: {
      xs: ['12px', '1.5'],
      sm: ['14px', '1.5'],
      md: ['15px', '1.55'],
      base: ['clamp(15px, 1.1vw, 17px)', '1.6'],
      lg: ['clamp(16px, 1.2vw, 18px)', '1.6'],
      xl: ['clamp(17px, 1.35vw, 20px)', '1.4'],
      '2xl': ['clamp(20px, 1.6vw, 24px)', '1.25'],
      '3xl': ['clamp(32px, 3vw, 40px)', '1.1'],
      '4xl': ['56px', '1'],
      '5xl': ['clamp(40px, 4.4vw, 64px)', '1'],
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
