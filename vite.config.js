import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import federation from "@originjs/vite-plugin-federation";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    federation({
      name: "favourites_app",
      filename: "remoteEntry.js",
      exposes: {
        "./Favourites": "./src/App.vue",
      },
      shared: ["vue"],
    }),
  ],
  preview: {
    port: 5002,
  },

  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
