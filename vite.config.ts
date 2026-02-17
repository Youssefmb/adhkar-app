import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'azkar_sabah.json',
        'azkar_massa.json',
        'azkar_salat.json'
      ],
      manifest: {
        name: 'Adhkar App',
        short_name: 'Adhkar',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#198754',
      }
    })
  ]
})
