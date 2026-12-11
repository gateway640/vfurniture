import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function staticFirstPreview(): Plugin {
  return {
    name: 'static-first-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url || req.method !== 'GET') return next();
        const urlPath = req.url.split('?')[0].split('#')[0];
        if (urlPath !== '/' && !path.extname(urlPath)) {
          const candidate = path.resolve(
            'dist',
            urlPath.replace(/^\/+|\/+$/g, ''),
            'index.html'
          );
          if (fs.existsSync(candidate)) {
            req.url = `${urlPath.replace(/\/+$/, '')}/index.html`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticFirstPreview()],
});
