import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url'; // Import the helper

// This is the modern ESM way to get the __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // This tells Vite how to handle path shortcuts
  resolve: {
    alias: {
      // Now this line will work!
      '@': path.resolve(__dirname, './src'),
    },
  },
});