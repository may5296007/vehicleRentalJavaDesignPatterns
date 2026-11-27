import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The Java sources in ../core are imported as raw text for the in-page code explorer.
  server: { fs: { allow: ['..'] } },
});
