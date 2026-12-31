import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    revised: z.coerce.date().optional(),
    topic: z.string().min(1),
    cover: z.string().startsWith('/art/').default('/art/monolith.webp'),
    draft: z.boolean().default(false),
  }),
});
export const collections = { writing };
