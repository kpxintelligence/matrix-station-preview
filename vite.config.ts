import { readFileSync } from "node:fs"
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "./",
  build: { copyPublicDir: false },
  plugins: [react(), tailwindcss(), {
    name: "approved-public-files",
    apply: "build",
    generateBundle() {
      // Keep unapproved profile photos out of the distributable.
      for (const fileName of ["robots.txt", "sitemap.xml", "llms.txt", "404.html"]) {
        const source = readFileSync(path.resolve(import.meta.dirname, "public", fileName))
        this.emitFile({ type: "asset", fileName, source })
      }
    },
  }],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})