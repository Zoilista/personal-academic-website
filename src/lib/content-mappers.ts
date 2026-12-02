
import { z } from "zod";

import type {
  Content,
  ContentFile,
} from "@/generated/prisma/client";

import type { ResearchItem } from "@/data/research";
import type { BlogPost } from "@/data/blog";
import type { Assignment } from "@/data/assignments";
import type { ContentKind } from "@/types/content";

import { contentTranslationsSchema } from "@/lib/content-schemas";
import { validateContentPayload } from "@/lib/content-validation";

type ContentWithFiles = Content & {
  files: ContentFile[];
};

type ContentPayload = z.infer<typeof contentTranslationsSchema>;

type ResearchPayload = Extract<
  ContentPayload,
  { type: "RESEARCH" }
>;

type BlogPayload = Extract<
  ContentPayload,
  { type: "BLOG" }
>;

type AssignmentPayload = Extract<
  ContentPayload,
  { type: "ASSIGNMENT" }
>;

function parsePayload<T extends ContentKind>(
  type: T,
  payload: unknown
) {
  const result = validateContentPayload(type, payload);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const path = issue.path.join(".");
        return `${path}: ${issue.message}`;
      })
      .join("; ");

    throw new Error(
      `Invalid ${type} content payload: ${details}`
    );
  }

  return result.data;
}

function calculateReadingTime(payload: BlogPayload): number {
  const text = JSON.stringify(payload.translations);
  const wordCount = text.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(wordCount / 200));
}

export function mapContentToResearch(
  record: Content
): ResearchItem {
  const payload = parsePayload(
    "RESEARCH",
    record.translations
  ) as ResearchPayload;

  return {
    slug: record.slug,
    translations: payload.translations,
    date: payload.date,
    sections: payload.sections,
    references: payload.references,
    referenceLinks: payload.referenceLinks,
  };
}

export function mapContentToBlog(
  record: Content
): BlogPost {
  const payload = parsePayload(
    "BLOG",
    record.translations
  ) as BlogPayload;

  return {
    slug: record.slug,
    translations: payload.translations,
    publishedAt:
      record.publishedAt?.toISOString() ??
      payload.publishedAt ??
      "",
    readingTime:
      payload.readingTime ??
      calculateReadingTime(payload),
    featured: record.featured,
    status:
      record.status === "PUBLISHED"
        ? "published"
        : "draft",
    coverImage: payload.coverImage,
  };
}

export function mapContentToAssignment(
  record: ContentWithFiles
): Assignment {
  const payload = parsePayload(
    "ASSIGNMENT",
    record.translations
  ) as AssignmentPayload;

  return {
    slug: record.slug,
    translations: payload.translations,
    courseCode: payload.courseCode,
    semester: payload.semester,
    assignedAt: payload.assignedAt,
    dueDate: payload.dueDate,
    completedAt: payload.completedAt,
    status: payload.status,
    files: record.files.map((file) => ({
      name: file.name,
      url: `/api/assignments/${encodeURIComponent(record.slug)}/files/${encodeURIComponent(file.id)}`,
      type: file.type.toLowerCase() as
        | "pdf"
        | "code"
        | "document"
        | "other",
      size:
        file.size !== null
          ? `${file.size} bytes`
          : undefined,
    })),
  };
}
