import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
//
// base is '/' because this is a GitHub Pages *user site* served at the domain
// root: https://hassan-alkhalifah.github.io/
// If you fork this into a *project site* (a repo whose name is NOT
// <username>.github.io), change base to '/<repo-name>/' or the built asset
// URLs will 404.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    // Split the heavy WebGL/animation libraries into their own chunks so the
    // initial HTML + CSS paint is never blocked on the three.js bundle. The
    // Scene is also React.lazy-loaded (see src/App.tsx) for the same reason.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
          postfx: ['@react-three/postprocessing', 'postprocessing'],
          gsap: ['gsap'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
