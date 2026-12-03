import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The story of sandford.systems, one chapter per era. Shown on /log/.
const chapters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/chapters' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    order: z.number(),
    sites: z.array(z.string()).default([]),
  }),
});

export const collections = { chapters };
