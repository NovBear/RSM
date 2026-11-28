import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Separate build used only to produce the Node bundle that pre-renders each
 * route to static HTML (see scripts/seo.mjs).
 */
export default defineConfig({
  plugins: [react()],
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "dist-ssr",
    emptyOutDir: true,
    copyPublicDir: false,
    target: "node20",
    rollupOptions: {
      output: { entryFileNames: "entry-server.js", format: "es" },
    },
  },
});
