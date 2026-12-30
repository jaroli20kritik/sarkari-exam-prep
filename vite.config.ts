import{defineConfig}from'vite'
import react from'@vitejs/plugin-react'
import tailwind from'@tailwindcss/vite'
import{viteSingleFile}from'vite-plugin-singlefile'
// One self-contained index.html: works on any static host, in a sub-folder, or opened from disk.
export default defineConfig({base:'./',plugins:[react(),tailwind(),viteSingleFile()]})
