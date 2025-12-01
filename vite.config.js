import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: './', // setting base path so it starts from "./" instead of "/"
  build: {
    outDir: 'dist-react',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        assistant: resolve(__dirname, 'assistant.html'),
      },
    },
    copyPublicDir: true,
    // Increase chunk size warning limit for large models
    chunkSizeWarningLimit: 500000, // 500MB for ONNX model
    assetsInlineLimit: 0, // Don't inline any assets
  },
  publicDir: 'public',
  server: {
    port: 5123,
    strictPort: true,
    // Serve model files during development
    fs: {
      allow: ['.'],
    },
    // Enable CORS for local development
    cors: true,
    // Increase timeout for large file downloads
    hmr: {
      timeout: 30000,
    },
  },
  // Optimize ONNX model loading
  optimizeDeps: {
    exclude: ['onnxruntime-web'],
  },
})
