import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this project from /museum/; local previews stay at /.
  base: process.env.GITHUB_PAGES === "true" ? "/museum/" : "/",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/three/")) return "vendor-three";
          if (id.includes("/node_modules/@dimforge/rapier"))
            return "vendor-physics";
          if (id.includes("/node_modules/@react-three/rapier/"))
            return "vendor-rapier";
          if (id.includes("/node_modules/@react-three/fiber/"))
            return "vendor-fiber";
          if (id.includes("/node_modules/@react-three/drei/"))
            return "vendor-drei";
          if (id.includes("/node_modules/framer-motion/"))
            return "vendor-motion";
          if (id.includes("/node_modules/zustand/")) return "vendor-state";
        },
      },
    },
  },
});
