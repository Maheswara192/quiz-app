import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/scert-pdf': {
        target: 'https://scert.telangana.gov.in',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/scert-pdf/, ''),
        configure: (proxy, _options) => {
          proxy.on('proxyRes', (proxyRes, req, res) => {
            // Remove the header that prevents embedding
            delete proxyRes.headers['x-frame-options'];
          });
        }
      }
    }
  }
})
