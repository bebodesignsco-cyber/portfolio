import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) => {
    const picture = z.object({
      src: image(),
      alt: z.string(),
      caption: z.string().optional(),
      size: z.enum(['full', 'half', 'third']).default('half'),
    });
    return z.object({
      title: z.string(),
      kind: z.enum(['case-study', 'gallery']),
      order: z.number(),
      summary: z.string(),
      dark: z.boolean().default(false),
      cover: picture,
      // Line drawing that opens the case study, black on white. Inverted on dark pages.
      wireframe: z
        .object({
          src: image(),
          alt: z.string(),
          // x and y are percentages of the image.
          callouts: z.array(
            z.object({ text: z.string(), x: z.number(), y: z.number(), side: z.enum(['above', 'below']) }),
          ),
        })
        .optional(),
      // Rows of the title block, in order.
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // Case studies only.
      sections: z
        .array(
          z.object({
            heading: z.string(),
            text: z.string(),
            images: z.array(picture).default([]),
            video: z.object({ src: z.string(), poster: z.string(), caption: z.string() }).optional(),
          }),
        )
        .default([]),
      // Gallery projects only.
      images: z.array(picture).default([]),
      // Unanswered questions. Shown on the page as a marked note until removed.
      todo: z.array(z.string()).default([]),
    });
  },
});

export const collections = { projects };
