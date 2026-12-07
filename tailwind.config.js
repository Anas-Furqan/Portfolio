/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    // One type scale: 14 / 16 / 18 / 24 / 32 / 48 / 72 (xs is for the terminal page only)
    fontSize: {
      xs: ['12px', '1.5'],
      sm: ['14px', '1.5'],
      base: ['16px', '1.6'],
      lg: ['18px', '1.6'],
      xl: ['24px', '1.3'],
      '2xl': ['32px', '1.15'],
      '3xl': ['48px', '1.1'],
      '4xl': ['72px', '1'],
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
