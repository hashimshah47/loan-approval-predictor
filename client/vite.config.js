import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' /* instead of @tailwindcss/postcss */
import { config } from 'dotenv';

config();
// https://vite.dev/config/
export default defineConfig({
  define:{
    'process.env':process.env
  },
  plugins: [    
    tailwindcss(),
    react()],
})
