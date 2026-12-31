import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist", 
  },
  base: "/", 
  server: {
    proxy: {
      "/api": {
        target: "https://technovahub-solution-backend-zz9h.onrender.com",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
