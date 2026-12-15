import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Public ID (it is visible in the page source). Override with META_PIXEL_ID.
const DEFAULT_META_PIXEL_ID = "954887197378733";

export default defineConfig({
  plugins: [
    {
      name: "meta-pixel-id",
      transformIndexHtml(html) {
        const pixelId = process.env.META_PIXEL_ID?.trim() || DEFAULT_META_PIXEL_ID;
        return html.replaceAll("__META_PIXEL_ID__", pixelId);
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
