// 1. Import the v4 plugin
import tailwindcssVite from '@tailwindcss/vite';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 2. Your theme is correct
      colors: {
        'primary': '#2563eb',
        'secondary': '#1e40af',
        'accent': '#60a5fa',
        'brand-text': '#1f2937',
        'light': '#f3f4f6',
        'brand-gray': '#6b7280',
        'success': '#059669',
        'error': 'rgb(255, 79, 48)',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  
  // 3. THIS IS THE FIX: Add the plugin here
  plugins: [
    tailwindcssVite(),
  ],
};