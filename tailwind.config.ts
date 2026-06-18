import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        panel: '0 20px 80px rgba(15, 23, 42, 0.15)'
      },
      backgroundImage: {
        'canvas-dots': 'radial-gradient(circle at center, rgba(148, 163, 184, 0.12) 1px, transparent 0)' 
      }
    }
  },
  plugins: []
} satisfies Config;
