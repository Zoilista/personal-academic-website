
import type {
  ContentBlock,
  Bilingual,
} from "@/types/content";

export type AssignmentFile = {
  name: string;
  url: string;
  type: "pdf" | "code" | "document" | "other";
  size?: string;
};

export type AssignmentTranslation = {
  title: string;
  description: string;
  course: string;
  technologies?: string[];
  tags: string[];
  content: ContentBlock[];
};

export type Assignment = {
  slug: string;
  translations: Bilingual<AssignmentTranslation>;
  courseCode?: string;
  semester: string;
  assignedAt: string;
  dueDate?: string;
  completedAt?: string;
  status: "completed" | "in-progress" | "upcoming";
  files: AssignmentFile[];
};

export const assignments: Assignment[] = [];
