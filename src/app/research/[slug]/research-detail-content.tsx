
"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { useLanguage } from "@/components/providers/language-provider";
import type { ResearchItem } from "@/data/research";

type IconProps = {
  size?: number;
  className?: string;
};

type ContentRendererProps = {
  blocks?: ResearchItem["translations"]["en"]["abstractContent"];
};

type Props = {
  research: ResearchItem;
  renderer: ComponentType<ContentRendererProps>;
  icons: {
    ArrowLeft: ComponentType<IconProps>;
    ArrowUpRight: ComponentType<IconProps>;
    BookOpen: ComponentType<IconProps>;
    CalendarDays: ComponentType<IconProps>;
    ExternalLink: ComponentType<IconProps>;
    FileText: ComponentType<IconProps>;
    FlaskConical: ComponentType<IconProps>;
  };
};

const copy = {
  en: {
    back: "Back to research",
    abstract: "Abstract",
    references: "References",
    sources: "Sources & References",
    noReferences: "Verified sources and bibliographic references will be listed here.",
    status: "Research status",
    statusDescription:
      "This page is currently a research draft. Its sections will be updated as the investigation progresses and findings are verified.",
    contents: "On this page",
    allResearch: "All research",
    homepage: "Back to homepage",
  },
  tr: {
    back: "Araştırmalara dön",
    abstract: "Özet",
    references: "Kaynaklar",
    sources: "Kaynaklar ve Referanslar",
    noReferences:
      "Doğrulanmış kaynaklar ve bibliyografik referanslar burada listelenecektir.",
    status: "Araştırma durumu",
    statusDescription:
      "Bu sayfa şu anda bir araştırma taslağıdır. İnceleme ilerledikçe ve bulgular doğrulandıkça bölümler güncellenecektir.",
    contents: "Bu sayfada",
    allResearch: "Tüm araştırmalar",
    homepage: "Ana sayfaya dön",
  },
};

export default function ResearchDetailContent({
  research,
  renderer: ContentRenderer,
  icons,
}: Props) {
  const { language } = useLanguage();
  const t = copy[language];
  const content = research.translations[language];

  const sections = research.sections.map((section) => ({
    id: section.id,
    ...section.translations[language],
  }));

  const tableOfContents = [
    { label: t.abstract, id: "abstract" },
    ...sections.map((section) => ({
      label: section.title,
      id: section.id,
    })),
    { label: t.references, id: "references" },
  ];

  const references = research.references[language];

  const hasReferences =
    references.length > 0 ||
    Boolean(research.referenceLinks?.length);

  const {
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    ExternalLink,
    FileText,
    FlaskConical,
  } = icons;

  return (
    <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
      <div className="pt-10">
        <Link
          href="/research"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          {t.back}
        </Link>
      </div>

      <header className="border-b border-border py-20 md:py-28">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-accent" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {content.category}
          </span>
        </div>

        <h1 className="max-w-5xl text-4xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-5xl md:text-7xl">
          {content.title}
        </h1>

        <p className="mt-8 max-w-3xl text-base leading-8 text-muted sm:text-lg">
          {content.subtitle}
        </p>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-7 text-xs text-muted">
          <span className="flex items-center gap-2">
            <CalendarDays size={15} />
            {research.date}
          </span>

          <span className="flex items-center gap-2">
            <FileText size={15} />
            {content.type}
          </span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {content.status}
          </span>
        </div>
      </header>

      <div className="grid gap-16 py-16 md:grid-cols-[minmax(0,1fr)_260px] md:gap-20 md:py-24">
        <article className="min-w-0">
          <section id="abstract" className="scroll-mt-28">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen size={19} className="text-accent" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {t.abstract}
              </p>
            </div>

            {content.abstract.map((paragraph, index) => (
              <p
                key={index}
                className={`text-sm leading-8 ${
                  index === 0
                    ? "text-lg leading-9 text-foreground/90"
                    : "mt-5 text-muted"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <ContentRenderer blocks={content.abstractContent} />
          </section>

          {sections.map((section) => (
            <div key={section.id}>
              <div className="my-14 border-t border-border" />

              <section id={section.id} className="scroll-mt-28">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {section.label}
                </p>

                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {section.title}
                </h2>

                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-6 text-sm leading-8 text-muted"
                  >
                    {paragraph}
                  </p>
                ))}

                <ContentRenderer blocks={section.content} />
              </section>
            </div>
          ))}

          <div className="my-14 border-t border-border" />

          <section id="references" className="scroll-mt-28">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {String(sections.length + 1).padStart(2, "0")} / {t.references}
            </p>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.sources}
            </h2>

            {hasReferences ? (
              <div className="mt-6 space-y-5">
                {references.length > 0 && (
                  <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-muted">
                    {references.map((reference, index) => (
                      <li key={index}>{reference}</li>
                    ))}
                  </ol>
                )}

                {research.referenceLinks?.map((reference, index) => (
                  <a
                    key={index}
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-surface"
                  >
                    <span>
                      <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                        {reference.label}
                      </span>

                      {reference.type && (
                        <span className="mt-1 block text-xs capitalize text-muted">
                          {reference.type}
                        </span>
                      )}
                    </span>

                    <ExternalLink
                      size={15}
                      className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm leading-8 text-muted">
                {t.noReferences}
              </p>
            )}
          </section>

          <div className="mt-16 rounded-xl border border-border bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <FlaskConical size={19} className="text-accent" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                {t.status}
              </span>
            </div>

            <p className="mt-4 text-sm leading-7 text-muted">
              {t.statusDescription}
            </p>
          </div>
        </article>

        <aside className="md:sticky md:top-32 md:h-fit">
          <div className="border-l border-border pl-6">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {t.contents}
            </p>

            <nav className="flex flex-col gap-5 text-sm">
              {tableOfContents.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-3 text-muted transition-colors hover:text-foreground"
                >
                  <span className="font-mono text-[10px] text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>

      <footer className="flex flex-col justify-between gap-5 border-t border-border py-8 sm:flex-row sm:items-center">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          {t.allResearch}
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-foreground"
        >
          {t.homepage}
          <ArrowUpRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
