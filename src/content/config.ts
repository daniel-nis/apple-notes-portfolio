import { defineCollection, z } from 'astro:content';

const notesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pinned: z.boolean().default(false),
    date: z.date(),
    preview: z.string(),
  }),
});

export const collections = {
  notes: notesCollection,
};
