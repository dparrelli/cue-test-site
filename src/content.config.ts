import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The same post fields as a real Astro blog (Pep's), so Cue's website connection is tested on
// a realistic frontmatter map.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    category: z.enum(["news", "guides"]).default("guides"),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { blog };
