import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://my-portfolio-qz59.vercel.app",
  trailingSlash: "never",
  // The default removes line breaks before links, and the space between words with them.
  compressHTML: true,
  build: { format: "file" },
  // Scripts stay in files, so the Content-Security-Policy in vercel.json can forbid inline ones.
  vite: { build: { assetsInlineLimit: 0 } },
});
