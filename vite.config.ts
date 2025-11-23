import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        target: 'esnext', // OPTIMASI: Menggunakan fitur JS modern (lebih cepat & kecil)
        rollupOptions: {
          output: {
            manualChunks: {
              'vendor-react': ['react', 'react-dom'],
              'vendor-motion': ['framer-motion'],
              'vendor-icons': ['lucide-react'],
            }
          }
        },
        chunkSizeWarningLimit: 1000,
        minify: 'esbuild', // Esbuild 10-100x lebih cepat dari terser
        cssCodeSplit: true, // OPTIMASI: CSS di-load hanya saat dibutuhkan
      }
    };
});
