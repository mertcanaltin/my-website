// @ts-check
import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// Posts with `preview: true` stay out of the sitemap
const posts = "./src/content/blog";
const previews = readdirSync(posts)
  .filter((f) => /^preview: true$/m.test(readFileSync(`${posts}/${f}`, "utf8").split("\n---")[0]))
  .map((f) => f.replace(/\.mdx?$/, ""));

// https://astro.build/config
export default defineConfig({
  site: "https://altinmert.co",
  integrations: [mdx(), sitemap({ filter: (page) => !previews.some((id) => page.includes(`/blog/${id}/`)) })],
  adapter: cloudflare({
    platformProxy: {
      enabled: true,
    },
  }),
  markdown: {
    shikiConfig: {
      theme: "css-variables",
      wrap: false,
    },
  },
  redirects: {
    "/blog": "/",
  },
});
