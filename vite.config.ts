import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/vite';
export default defineConfig({
  plugins: [tailwind()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    manifest: true,
    target: 'es2022',
    rollupOptions: { input: { site: 'src/client.ts', styles: 'src/styles.css' } },
  },
});
