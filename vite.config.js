import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import sitemap from "vite-plugin-sitemap";
import ssrSsg from 'vite-plugin-ssr-ssg'



// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sitemap({
      hostname: "https://fluxcreativetech.com",
      exclude: ["/private", "/admin"],
    }),
    ssrSsg({
      staticDir: 'dist',
      routes: [
        '/',
        '/services',
        '/work',
        '/pricing',
        '/contact',
      ],
    }),
  ],
  base: "/",
})

