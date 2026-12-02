
import { prisma } from "@/lib/prisma";

import {
  mapContentToResearch,
  mapContentToBlog,
  mapContentToAssignment,
} from "@/lib/content-mappers";

// RESEARCH

export async function getPublishedResearch() {
  const records = await prisma.content.findMany({
    where: {
      type: "RESEARCH",
      status: "PUBLISHED",
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return records.map(mapContentToResearch);
}

export async function getPublishedResearchBySlug(
  slug: string
) {
  const record = await prisma.content.findFirst({
    where: {
      slug,
      type: "RESEARCH",
      status: "PUBLISHED",
    },
  });

  return record ? mapContentToResearch(record) : null;
}

// BLOG

export async function getPublishedBlogPosts() {
  const records = await prisma.content.findMany({
    where: {
      type: "BLOG",
      status: "PUBLISHED",
    },
    orderBy: {
      publishedAt: "desc",
    },
  });

  return records.map(mapContentToBlog);
}

export async function getPublishedBlogPostBySlug(
  slug: string
) {
  const record = await prisma.content.findFirst({
    where: {
      slug,
      type: "BLOG",
      status: "PUBLISHED",
    },
  });

  return record ? mapContentToBlog(record) : null;
}

// ASSIGNMENTS

export async function getPublishedAssignments() {
  const records = await prisma.content.findMany({
    where: {
      type: "ASSIGNMENT",
      status: "PUBLISHED",
    },
    include: {
      files: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return records.map(mapContentToAssignment);
}

export async function getPublishedAssignmentBySlug(
  slug: string
) {
  const record = await prisma.content.findFirst({
    where: {
      slug,
      type: "ASSIGNMENT",
      status: "PUBLISHED",
    },
    include: {
      files: true,
    },
  });

  return record ? mapContentToAssignment(record) : null;
}
