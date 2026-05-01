import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const menu = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/menu" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      price: z.number().positive(),
      currency: z.string().default("₱"),
      category: z.enum(["brew", "pastry"]),
      image: image(),
      featured: z.boolean().default(false),
      order: z.number().int().nonnegative().default(0),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    author: z.string().default("Roast House"),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { menu, journal };
