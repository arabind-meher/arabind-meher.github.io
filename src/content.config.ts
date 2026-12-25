import { defineCollection, type SchemaContext } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// strictObject rejects unknown fields, so a misspelled name fails the build.
const text = z.string().trim().min(1);
const link = z.url({ protocol: /^https$/ });
const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use year and month, such as 2024-06');
const picture = (image: SchemaContext['image']) => z.strictObject({ src: image(), alt: text });

// Astro does not check references at build time, so check that the file exists.
const projectFiles = import.meta.glob('./data/projects/*.md');
const projectId = text.refine((id) => `./data/projects/${id}.md` in projectFiles, {
  error: (issue) => `No project file named "${issue.input}.md" in src/data/projects/`,
});

// Each YAML file holds one entry under one top-level key, such as `skills:`.
const site = defineCollection({
  loader: file('src/data/site.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      name: text,
      description: text,
      greeting: text,
      headline: text,
      intro: text.optional(),
      facts: z.array(z.strictObject({ title: text, detail: text.optional() })),
      links: z.array(z.strictObject({ label: text, url: link })),
      email: z.email().optional(),
      photo: picture(image).optional(),
      // A file in public/. The button stays hidden until the file is there.
      resume: text.startsWith('/').optional(),
      // Shown when a link to the site is shared: PNG or JPEG, 1200 by 630 pixels.
      shareImage: picture(image).optional(),
    }),
});

const about = defineCollection({
  loader: glob({ pattern: 'about.md', base: './src/data' }),
  schema: z.strictObject({ summary: text }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/data/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: text,
      summary: text,
      tags: z.array(text).min(1),
      status: z.enum(['in-progress', 'finished', 'paused']),
      order: z.number(),
      featured: z.boolean().default(false),
      tagline: text.optional(),
      result: text.optional(),
      repo: link.optional(),
      demo: link.optional(),
      image: picture(image).optional(),
      drawing: z.enum(['books', 'photos']).optional(),
      steps: z.array(z.strictObject({ title: text, detail: text })).min(1).optional(),
      draft: z.boolean().default(false),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/data/posts' }),
  schema: ({ image }) =>
    z.strictObject({
      title: text,
      summary: text,
      url: link,
      date: z.date(),
      featured: z.boolean().default(false),
      tags: z.array(text).default([]),
      cover: picture(image).optional(),
      draft: z.boolean().default(false),
    }),
});

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.array(
    z.strictObject({
      role: text,
      company: text,
      start: yearMonth,
      end: yearMonth.optional(),
      highlights: z.array(text).default([]),
      tags: z.array(text).default([]),
    }),
  ),
});

const education = defineCollection({
  loader: file('src/data/education.yaml'),
  schema: z.array(
    z.strictObject({
      degree: text,
      school: text,
      end: z.number().int().optional(),
      note: text.optional(),
    }),
  ),
});

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z.array(
    z.strictObject({
      group: text,
      items: z
        .array(z.strictObject({ name: text, projects: z.array(projectId).default([]) }))
        .min(1),
    }),
  ),
});

export const collections = { site, about, projects, posts, experience, education, skills };
