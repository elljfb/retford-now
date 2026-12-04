import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://retford.info",
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
});
