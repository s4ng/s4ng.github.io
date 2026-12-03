import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const BLOG_BASE = './src/content/blog';

// A post is either a top-level `slug.md` or a folder's `slug/index.md`.
// `type: series` marks a folder whose other `.md` files are the series' parts.
const blog = defineCollection({
  loader: glob({ pattern: ['*.md', '*/index.md'], base: BLOG_BASE }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['single', 'series']).default('single'),
    tags: z.array(z.string()).optional().default([]),
    description: z.string().optional(),
  }),
});

// Parts of a series post: every non-index `.md` inside a series folder.
// The folder they sit in names the series they belong to.
const seriesPart = defineCollection({
  loader: glob({ pattern: ['*/*.md', '!*/index.md'], base: BLOG_BASE }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    description: z.string().optional(),
  }),
});

export const collections = { blog, seriesPart };
