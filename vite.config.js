import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // <--- Correct name has "plugin"
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})