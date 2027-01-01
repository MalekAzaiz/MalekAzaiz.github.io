import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      summary: z.string(),
      /** One short, checked fact shown on the home page card. */
      proof: z.string().max(60),
      status: z.enum(['live', 'complete', 'in progress']),
      order: z.number().int(),
      tools: z.array(z.string()).min(1),
      result: z.string(),
      image: image(),
      imageAlt: z.string(),
      imageCaption: z.string().optional(),
      /** More images, shown below the first one. */
      moreImages: z
        .array(z.strictObject({ image: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      demo: z.url().optional(),
      api: z.url().optional(),
      repo: z.url().optional(),
    }),
});

export const collections = { projects };
