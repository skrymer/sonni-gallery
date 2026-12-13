import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One exhibition = one folder in src/content/exhibitions/<slug>/ with index.md and up to 10 photos.
const exhibitions = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/exhibitions', generateId: ({ entry }) => entry.replace(/\/index\.md$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      caption: z.string(),                 // the short wall text shown before the photos
      date: z.coerce.date(),
      photos: z.array(z.object({
        src: image(),
        alt: z.string(),                   // what the photo shows, for screen readers
        title: z.string().optional(),      // optional name on the placard, e.g. "Morning visitor"
      })).min(1).max(10),
      cover: z.number().int().min(0).default(0), // which photo (0 = first) is the cover on the home page
      draft: z.boolean().default(false),
    }),
});

export const collections = { exhibitions };
