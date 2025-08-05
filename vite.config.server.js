import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        'index': 'server/index.js',
        'node-build': 'server/node-build.js'
      },
      formats: ['es']
    },
    rollupOptions: {
      external: ['express', 'cors', 'dotenv', 'serverless-http']
    },
    outDir: 'dist/server'
  }
});
