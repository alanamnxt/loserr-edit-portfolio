import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work on any static host, including sub-folders
// (GitHub Pages project sites, shared hosting, etc.).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2019',
    sourcemap: false,
  },
});
