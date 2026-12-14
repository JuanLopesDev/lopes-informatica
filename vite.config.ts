import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:preview` gera um único HTML (demonstração).
export default defineConfig(({ mode }) => ({
  base: mode === 'preview-file' ? './' : '/lopes-informatica/',
  plugins: [react(), tailwindcss(), ...(mode === 'preview-file' ? [viteSingleFile()] : [])],
  define: { __SINGLE_FILE__: JSON.stringify(mode === 'preview-file') },
  build: { outDir: mode === 'preview-file' ? 'dist-preview' : 'dist' },
  ssr: { noExternal: true },
}))
