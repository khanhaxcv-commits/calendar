import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Khi deploy lên GitHub Pages, trang nằm ở https://<tài-khoản>.github.io/calendar/ nên cần base '/calendar/'.
// Workflow đặt VITE_BASE; chạy local (npm run dev) thì base là '/'.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
