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
  input: {
    home: resolve(import.meta.dirname, "index.html"),
    outreach: resolve(import.meta.dirname, "outreach/index.html"),
    robots: resolve(import.meta.dirname, "robots/index.html"),
    about: resolve(import.meta.dirname, "about/index.html"),
    join: resolve(import.meta.dirname, "join/index.html"),
    history: resolve(import.meta.dirname, "history/index.html"),
    wip: resolve(import.meta.dirname, "wip/index.html"),
    sponsors: resolve(import.meta.dirname, "sponsors/index.html"),
  },
});
