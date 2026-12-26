import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yaml = (name: string) => glob({ base: `./src/content/${name}`, pattern: '*.yaml' });

// Files in public/ are referenced from the site root.
const asset = z.string().startsWith('/');

const cases = defineCollection({
  loader: yaml('cases'),
  schema: z.strictObject({
    order: z.number().int().positive(),
    title: z.string(),
    situation: z.string(),
    action: z.string(),
    result: z.string(),
  }),
});

const roles = defineCollection({
  loader: yaml('roles'),
  schema: z.strictObject({
    start: z.number().int(),
    end: z.number().int(),
    company: z.string(),
    title: z.string(),
    summary: z.string(),
  }),
});

const projects = defineCollection({
  loader: yaml('projects'),
  schema: z.strictObject({
    order: z.number().int().positive(),
    name: z.string(),
    summary: z.string(),
    note: z.string().optional(),
    // Links and video are optional: nothing renders until they exist.
    links: z.array(z.strictObject({ label: z.string(), url: z.union([asset, z.url()]) })).default([]),
    video: z
      .strictObject({
        src: asset,
        poster: asset,
        width: z.number(),
        height: z.number(),
        description: z.string(),
      })
      .optional(),
  }),
});

export const collections = { cases, roles, projects };
