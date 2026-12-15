import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// VITE_HASH_ROUTER=1 builds a version with relative paths and #hash links, used for previews.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_HASH_ROUTER === '1' ? './' : '/',
});
