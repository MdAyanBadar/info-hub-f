// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/quoteapi": {
        target: "https://api.quotable.io",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/quoteapi/, ""),
      },
    },
  },
});
