import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Crucial: base must match the subroute where Express serves this app
export default defineConfig({
  plugins: [react()],
  base: '/admin/',
  server: {
    // En desarrollo, reenvía /api al servidor Express (npm run server)
    proxy: { '/api': 'http://localhost:3000' }
  }
});
