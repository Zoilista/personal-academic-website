
export type ContentParagraph = {
  type: "paragraph";
  text: string;
};

export type ContentEquation = {
  type: "equation";
  latex: string;
  caption?: string;
};

export type ContentCode = {
  type: "code";
  language: string;
  code: string;
  caption?: string;
};

export type ContentImage = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type ContentTable = {
  type: "table";
  headers: string[];
  rows: string[][];
  caption?: string;
};

export type ContentQuote = {
  type: "quote";
  text: string;
  author?: string;
  source?: string;
};

export type ContentList = {
  type: "list";
  ordered?: boolean;
  items: string[];
};

export type ContentBlock =
  | ContentParagraph
  | ContentEquation
  | ContentCode
  | ContentImage
  | ContentTable
  | ContentQuote
  | ContentList;

export type Language = "tr" | "en";

export type Bilingual<T> = {
  tr: T;
  en: T;
};

export type ContentBase = {
  slug: string;
  featured: boolean;
};

export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type ContentKind = "ASSIGNMENT" | "BLOG" | "RESEARCH";
