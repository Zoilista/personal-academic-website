
import type {
  ContentBlock,
  Bilingual,
} from "@/types/content";

export type BlogTranslation = {
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  content: ContentBlock[];
};

export type BlogPost = {
  slug: string;
  translations: Bilingual<BlogTranslation>;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  status: "draft" | "published";
  coverImage?: string;
};

export const blogPosts: BlogPost[] = [];
