import { defineConfig } from 'vite';
// base relativa: el build (carpeta dist) funciona abriéndolo en cualquier ruta o subido a Netlify
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 1200 } });
