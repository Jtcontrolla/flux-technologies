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
      // SPA routes: the plugin only sees index.html, so list the real pages.
      dynamicRoutes: ['/about', '/services', '/work', '/pricing', '/contact', '/privacy-policy'],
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

