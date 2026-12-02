import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from 'vite-plugin-vue-devtools';
import { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: tag => tag === 'behold-widget'
        },
      },
    }),
    vueDevTools(),
  ],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        outreach: resolve(__dirname, "outreach/index.html"),
        robots: resolve(__dirname, "robots/index.html"),
        about: resolve(__dirname, "about/index.html"),
        join: resolve(__dirname, "join/index.html"),
        wip: resolve(__dirname, "wip/index.html"),
        sponsors: resolve(__dirname, "sponsors/index.html"),
      },
    },
  },
  base: "/",
});
