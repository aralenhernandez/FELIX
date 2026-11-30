import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite abrir la carpeta dist/ desde cualquier ruta o subirla a GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
});
