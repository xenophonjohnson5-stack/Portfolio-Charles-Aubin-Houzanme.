import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // Point crucial !
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Force la copie de tous les fichiers statiques
    assetsInclude: ['**/*.jpg', '**/*.png', '**/*.svg']
  },
  publicDir: 'public'
})
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 3000,
//     host: true
//   },
//   // Configuration pour Vercel
//   build: {
//     outDir: 'dist',
//     sourcemap: false,
//     minify: 'terser',
//     terserOptions: {
//       compress: {
//         drop_console: true,
//         drop_debugger: true
//       }
//     }
//   },
//   // Important pour le routing SPA
//   base: '/'
// })