import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

const spaFallback: Plugin = {
  name: "spa-404-fallback",
  apply: "build",
  closeBundle() {
    const outDir = fileURLToPath(new URL("./dist", import.meta.url));
    mkdirSync(outDir, { recursive: true });
    copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`);
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), spaFallback],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  build: {
    target: "es2022",
    cssMinify: true,
    sourcemap: false,
  },
});
