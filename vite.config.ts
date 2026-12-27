import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: [
        '**/imagens_selecao/**',
        '**/imagens_aprovadas/**',
        '**/imagens_novas_aprovadas/**',
        '**/Novas imagens/**',
        '**/personas dune/**',
      ],
    },
  },
});
