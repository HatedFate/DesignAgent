import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';



// Vite Service Uses Port 5173 By Default
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000'
    }
  }
});