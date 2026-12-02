import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base path = repo name
export default defineConfig({
  plugins: [react()],
  base: '/MA-Chem2-LectureFinal/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        // one chunk per lab + a vendor chunk keeps every file well under 500 kB
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          const m = id.match(/chapters[\/](ch\d+)_/);
          if (m) return m[1];
        }
      }
    }
  }
});
