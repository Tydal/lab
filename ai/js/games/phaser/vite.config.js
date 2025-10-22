import { defineConfig } from 'vite';

export default defineConfig({
  // Base public path
  base: './',

  // Build options
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Optimize for Phaser
    rollupOptions: {
      output: {
        manualChunks: {
          phaser: ['phaser']
        }
      }
    }
  },

  // Server options for development
  server: {
    port: 3000,
    open: true,
    host: true
  },

  // Preview server options
  preview: {
    port: 8080,
    open: true
  }
});
