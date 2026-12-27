import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, TAGS } from './notes';

// One .mdx file per case study.
const work = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string().max(160),
    client: z.string(),
    role: z.string(),
    dates: z.string(),
    stack: z.array(z.string()).min(1),
    outcome: z.string(),
    code: z.url().optional(),
  }),
});

// One .md file per home page entry.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      tier: z.enum(['case-study', 'short']),
      order: z.number(),
      client: z.string(),
      year: z.string().regex(/^\d{4}$/),
      stack: z.array(z.string()).min(1),
      caseStudy: reference('work').optional(),
      linkLabel: z.string().optional(),
    })
    .refine((d) => d.tier !== 'case-study' || Boolean(d.caseStudy), {
      error: 'a case-study entry needs a caseStudy reference',
      path: ['caseStudy'],
    })
    .refine((d) => !d.caseStudy || Boolean(d.linkLabel), {
      error: 'linkLabel is required when caseStudy is set',
      path: ['linkLabel'],
    }),
});

// One .mdx file per post. The file name is its address: /notes/<file name>/.
const notes = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/notes' }),
  schema: z
    .strictObject({
      title: z.string(),
      description: z.string().min(50).max(160),
      date: z.date(),
      updated: z.date().optional(),
      category: z.enum(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]),
      tags: z
        .array(z.enum(Object.keys(TAGS) as (keyof typeof TAGS)[]))
        .min(1)
        .max(3)
        .refine((tags) => new Set(tags).size === tags.length, { error: 'a tag is listed twice' }),
      project: reference('work').optional(),
      draft: z.boolean().default(false),
    })
    .refine((d) => !d.updated || d.updated >= d.date, {
      error: 'updated is earlier than date',
      path: ['updated'],
    }),
});

// One resume.yaml. Strict, so a stray key (a phone number, say) fails the build.
const resume = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/resume' }),
  schema: z.strictObject({
    contact: z.strictObject({
      name: z.string(),
      title: z.string(),
      region: z.string(),
      email: z.email(),
      website: z.string(),
      github: z.string(),
      linkedin: z.string(),
    }),
    summary: z.string(),
    summaryClosing: z.string().optional(),
    experience: z.array(
      z.strictObject({
        title: z.string(),
        organization: z.string(),
        location: z.string(),
        dates: z.string(),
        bullets: z.array(z.string()).min(1),
      }),
    ),
    projects: z.array(
      z.strictObject({
        name: z.string(),
        kind: z.string(),
        year: z.string().regex(/^\d{4}$/),
        link: z.string().optional(),
        bullets: z.array(z.string()).min(1),
      }),
    ),
    skills: z.array(
      z.strictObject({
        label: z.string(),
        items: z.string(),
      }),
    ),
    education: z.array(
      z.strictObject({
        degree: z.string(),
        school: z.string(),
        location: z.string(),
        dates: z.string(),
        bullets: z.array(z.string()).optional(),
      }),
    ),
  }),
});

export const collections = { work, projects, notes, resume };
