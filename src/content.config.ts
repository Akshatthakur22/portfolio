import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const linkSchema = z.object({
  label: z.string(),
  href: z.url(),
});

/** Where I have worked. One entry per organization. */
const roles = defineCollection({
  loader: glob({ base: "./src/content/roles", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    /** Left out when the role already names the organization. */
    organization: z.string().optional(),
    role: z.string(),
    location: z.string(),
    /** The Experience heading this role sits under. */
    group: z.enum(["work", "campus"]),
    start: z.coerce.date(),
    /** Controls the visible portfolio order. Lower values appear first. */
    displayOrder: z.number(),
    /** null means "still there". */
    end: z.coerce.date().nullable().default(null),
    summary: z.string(),
    /** One short, dated or countable outcome. */
    result: z.string().optional(),
    href: z.url().optional(),
  }),
});

/** What I did in those roles. `org` points at a roles entry id. */
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    descriptor: z.string(),
    summary: z.string(),
    year: z.string(),
    /** Sorts newest first within an org. */
    order: z.number(),
    /** The way a build appears on the public Build page. */
    category: z.enum(["hackathon", "program", "community", "system", "personal"]),
    /** Optional cluster inside a category, e.g. the three Anthropic hackathons. */
    group: z.string().optional(),
    featured: z.boolean().default(false),
    href: z.url().optional(),
    links: z.array(linkSchema).default([]),
  }),
});

/** Research papers, technical essays, and long-form explorations. */
const writing = defineCollection({
  loader: glob({ base: "./src/content/writing", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).default([]),
    institution: z.string().optional(),
    type: z.string().default("Research paper"),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    whyItMatters: z.string().optional(),
    pdfUrl: z.string().optional(),
    publishDate: z.coerce.date().optional(),
    updateDate: z.coerce.date().optional(),
    order: z.number().default(1),
    featured: z.boolean().default(true),
  }),
});

/** Things worth reading, and why. */
const reading = defineCollection({
  loader: glob({ base: "./src/content/reading", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    kind: z.enum(["Book", "Essay", "Paper", "Talk"]),
    note: z.string(),
    order: z.number(),
    url: z.url().optional(),
    /** Spine colour on the shelf. Falls back to a rotating set when absent. */
    color: z.string().optional(),
    /** Roughly how thick the book is, 1–5. Only affects the spine's width. */
    thickness: z.number().min(1).max(5).optional(),
  }),
});

export const collections = { roles, projects, writing, reading };
