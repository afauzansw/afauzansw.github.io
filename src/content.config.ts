import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      experienceId: z.string(),
      title: z.string(),
      cvTitle: z.string().optional(),
      highlights: z.array(z.string()).optional(),
      summary: z.string(),
      stack: z.array(z.string()),
      year: z.number(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      link: z.string().url().optional(),
      repo: z.string().url().optional(),
    }),
});

export const collections = { projects };
