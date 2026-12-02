
import type {
  ContentBlock,
  Bilingual,
} from "@/types/content";

export type {
  ContentParagraph as ResearchParagraph,
  ContentEquation as ResearchEquation,
  ContentCode as ResearchCode,
  ContentImage as ResearchImage,
  ContentTable as ResearchTable,
  ContentQuote as ResearchQuote,
  ContentList as ResearchList,
  ContentBlock as ResearchContentBlock,
} from "@/types/content";

export type ResearchSectionContent = {
  label: string;
  title: string;
  paragraphs: string[];
  content?: ContentBlock[];
};

export type ResearchSection = {
  id: string;
  translations: Bilingual<ResearchSectionContent>;
};

export type ResearchReferenceLink = {
  label: string;
  url: string;
  type?: "paper" | "article" | "documentation" | "dataset" | "other";
};

export type ResearchTranslation = {
  title: string;
  subtitle: string;
  category: string;
  status: string;
  type: string;
  abstract: string[];
  abstractContent?: ContentBlock[];
};

export type ResearchItem = {
  slug: string;
  translations: Bilingual<ResearchTranslation>;
  date: string;
  sections: ResearchSection[];
  references: Bilingual<string[]>;
  referenceLinks?: ResearchReferenceLink[];
};

export const researchItems: ResearchItem[] = [
  // Mevcut araştırma kaydını buraya aynen taşı.
];
