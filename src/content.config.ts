import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Transform string to Date object
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    // A preview has a page but is not listed, not in RSS or the sitemap, and noindex
    preview: z.boolean().optional(),
    authors: z
      .array(z.object({ name: z.string(), image: z.string(), url: z.string() }))
      .optional(),
  }),
});

export const collections = { blog };
