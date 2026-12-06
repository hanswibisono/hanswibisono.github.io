import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
    // For pieces published elsewhere: the link and where it appeared. No body needed.
    url: z.string().url().optional(),
    publication: z.string().optional(),
  }),
});

const reading = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reading' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    // society | thinking | philosophy | fiction (labels live in src/pages/reading.astro)
    category: z.enum(['society', 'thinking', 'philosophy', 'fiction']),
    status: z.enum(['reading', 'finished', 'want-to-read']).default('finished'),
    cover: z.string().url().optional(), // optional: your own cover image URL
    finished: z.coerce.date().optional(),
    rating: z.number().min(1).max(5).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number().optional(),
    link: z.string().url().optional(),
    order: z.number().default(0),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    start: z.string().optional(),
    end: z.string().optional(),
    location: z.string().optional(),
    kind: z.enum(['work', 'education']).default('work'),
    order: z.number().default(0),
  }),
});

export const collections = { writing, reading, projects, experience };
