
import { z } from "zod";

const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("paragraph"),
    text: z.string().min(1).max(30000),
  }),
  z.object({
    type: z.literal("equation"),
    latex: z.string().min(1).max(5000),
    caption: z.string().max(500).optional(),
  }),
  z.object({
    type: z.literal("code"),
    language: z.string().min(1).max(50),
    code: z.string().min(1).max(30000),
    caption: z.string().max(500).optional(),
  }),
  z.object({
    type: z.literal("image"),
    src: z.string().url().max(2000),
    alt: z.string().min(1).max(500),
    caption: z.string().max(500).optional(),
  }),
  z.object({
    type: z.literal("table"),
    headers: z.array(z.string().max(500)).min(1).max(20),
    rows: z.array(
      z.array(z.string().max(2000)).min(1).max(20)
    ).max(100),
    caption: z.string().max(500).optional(),
  }),
  z.object({
    type: z.literal("quote"),
    text: z.string().min(1).max(10000),
    author: z.string().max(300).optional(),
    source: z.string().max(1000).optional(),
  }),
  z.object({
    type: z.literal("list"),
    ordered: z.boolean().optional(),
    items: z.array(z.string().min(1).max(2000)).min(1).max(100),
  }),
]);

const bilingualSchema = <T extends z.ZodType>(schema: T) =>
  z.object({
    tr: schema,
    en: schema,
  });

const researchTranslationSchema = z.object({
  title: z.string().min(1).max(300),
  subtitle: z.string().max(2000),
  category: z.string().max(150),
  status: z.string().max(150),
  type: z.string().max(150),
  abstract: z.array(z.string().max(10000)).max(30),
  abstractContent: z.array(contentBlockSchema).max(200).optional(),
});

const researchSectionTranslationSchema = z.object({
  label: z.string().min(1).max(150),
  title: z.string().min(1).max(300),
  paragraphs: z.array(z.string().max(10000)).max(100),
  content: z.array(contentBlockSchema).max(200).optional(),
});

const researchSectionSchema = z.object({
  id: z.string().min(1).max(100),
  translations: bilingualSchema(researchSectionTranslationSchema),
});

const referenceLinkSchema = z.object({
  label: z.string().min(1).max(300),
  url: z.string().url().max(2000),
  type: z.enum([
    "paper",
    "article",
    "documentation",
    "dataset",
    "other",
  ]).optional(),
});

const researchTranslationsSchema = z.object({
  tr: researchTranslationSchema,
  en: researchTranslationSchema,
});

const blogTranslationSchema = z.object({
  title: z.string().min(1).max(300),
  excerpt: z.string().max(2000),
  category: z.string().max(150),
  tags: z.array(z.string().max(80)).max(30),
  content: z.array(contentBlockSchema).max(300),
});

const assignmentTranslationSchema = z.object({
  title: z.string().min(1).max(300),
  description: z.string().max(2000),
  course: z.string().max(200),
  technologies: z.array(z.string().max(80)).max(30).optional(),
  tags: z.array(z.string().max(80)).max(30),
  content: z.array(contentBlockSchema).max(300),
});

export const contentTranslationsSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("RESEARCH"),
    translations: researchTranslationsSchema,
    date: z.string().min(1).max(30),
    sections: z.array(researchSectionSchema).max(50),
    references: bilingualSchema(
      z.array(z.string().max(2000)).max(100)
    ),
    referenceLinks: z.array(referenceLinkSchema).max(100).optional(),
  }),

  z.object({
    type: z.literal("BLOG"),
    translations: bilingualSchema(blogTranslationSchema),
    publishedAt: z.string().max(30).optional(),
    readingTime: z.number().int().min(1).max(300).optional(),
    coverImage: z.string().url().max(2000).optional(),
  }),

  z.object({
    type: z.literal("ASSIGNMENT"),
    translations: bilingualSchema(assignmentTranslationSchema),
    courseCode: z.string().max(50).optional(),
    semester: z.string().max(50),
    assignedAt: z.string().min(1).max(30),
    dueDate: z.string().max(30).optional(),
    completedAt: z.string().max(30).optional(),
    status: z.enum(["completed", "in-progress", "upcoming"]),
  }),
]);
