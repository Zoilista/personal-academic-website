
"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  FileText,
  FlaskConical,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";
import type { ResearchItem } from "@/data/research";

const copy = {
  en: {
    eyebrow: "Research & Investigation",
    titleFirst: "Questions worth",
    titleSecond: "investigating.",
    description:
      "A collection of technical investigations, research notes and explorations across mathematics, computer science and artificial intelligence.",
    focusTitle: "Research focus",
    focusDescription:
      "Understanding complex systems through mathematical reasoning, technical investigation and experimentation.",
    explore: "Explore selected investigations",
    selectedWork: "Selected work",
    investigations: "Investigations.",
    project: "project",
    projects: "projects",
    approach: "Approach",
    philosophy:
      "Research is not only about finding answers. It is also about asking better questions.",
    philosophyDescription:
      "Each investigation aims to document the process: the questions, the methodology, the evidence and the conclusions.",
    footer: "Research & independent investigations.",
    backHome: "Back to home",
    read: "Read",
    empty:
      "No research has been published yet. New investigations will appear here.",
  },
  tr: {
    eyebrow: "Araştırma ve İnceleme",
    titleFirst: "Araştırılmaya değer",
    titleSecond: "sorular.",
    description:
      "Matematik, bilgisayar bilimleri ve yapay zeka alanlarında gerçekleştirdiğim teknik incelemeleri, araştırma notlarını ve keşifleri bir araya getiren çalışmalar.",
    focusTitle: "Araştırma odağı",
    focusDescription:
      "Karmaşık sistemleri matematiksel akıl yürütme, teknik inceleme ve deneyler aracılığıyla anlamak.",
    explore: "Seçili araştırmaları keşfet",
    selectedWork: "Seçili çalışmalar",
    investigations: "Araştırmalar.",
    project: "proje",
    projects: "proje",
    approach: "Yaklaşım",
    philosophy:
      "Araştırma yalnızca cevapları bulmakla ilgili değildir. Daha iyi sorular sormakla da ilgilidir.",
    philosophyDescription:
      "Her araştırmada süreci belgelemeyi amaçlıyorum: soruları, yöntemi, kanıtları ve sonuçları.",
    footer: "Araştırma ve bağımsız incelemeler.",
    backHome: "Ana sayfaya dön",
    read: "Oku",
    empty:
      "Henüz yayınlanmış bir araştırma bulunmuyor. Yeni çalışmalar burada yer alacak.",
  },
};

type ResearchContentProps = {
  researchItems: ResearchItem[];
};

export default function ResearchContent({
  researchItems,
}: ResearchContentProps) {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <section className="border-b border-border py-24 md:py-32">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              {t.eyebrow}
            </span>
          </div>

          <div className="grid gap-12 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-6xl md:text-7xl">
                {t.titleFirst}
                <br />
                <span className="text-muted">{t.titleSecond}</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {t.description}
              </p>
            </div>

            <div className="border-l border-border pl-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                {t.focusTitle}
              </p>
              <p className="mt-4 text-sm leading-7">
                {t.focusDescription}
              </p>
            </div>
          </div>

          <div className="mt-16 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted">
            <ArrowDownRight size={16} className="text-accent" />
            {t.explore}
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {t.selectedWork}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {t.investigations}
              </h2>
            </div>

            <span className="font-mono text-xs text-muted">
              {String(researchItems.length).padStart(2, "0")}{" "}
              {researchItems.length === 1 ? t.project : t.projects}
            </span>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {researchItems.length === 0 ? (
              <p className="py-16 text-sm leading-7 text-muted">
                {t.empty}
              </p>
            ) : (
              researchItems.map((item, index) => {
                const href = `/research/${item.slug}`;
                const content = item.translations[language];

                const isInProgress =
                  content.status.toLowerCase().includes("progress") ||
                  content.status.toLowerCase().includes("devam");

                return (
                  <Link
                    key={item.slug}
                    href={href}
                    className="group block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                    aria-label={`${t.read} ${content.title}`}
                  >
                    <article className="grid gap-7 py-9 transition-colors duration-300 md:grid-cols-[70px_1fr_180px] md:gap-10">
                      <span className="font-mono text-sm text-muted">
                        / {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-accent">
                          {content.category}
                        </p>

                        <h3 className="max-w-3xl text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                          {content.title}
                        </h3>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                          {content.subtitle}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-muted">
                          <span className="flex items-center gap-2">
                            <FileText size={14} />
                            {content.type}
                          </span>
                          <span>{item.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end md:gap-5 md:pt-1">
                        <span className="flex items-center gap-2 text-xs text-muted">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isInProgress
                                ? "bg-accent"
                                : "bg-muted/40"
                            }`}
                          />
                          {content.status}
                        </span>

                        <ArrowRight
                          size={17}
                          className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                        />
                      </div>
                    </article>
                  </Link>
                );
              })
            )}
          </div>
        </section>

        <section className="mb-20 grid gap-8 rounded-2xl border border-border bg-surface p-8 sm:p-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <FlaskConical
              size={25}
              strokeWidth={1.4}
              className="text-accent"
            />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {t.approach}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">
              {t.philosophy}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
              {t.philosophyDescription}
            </p>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-4 border-t border-border py-8 text-xs text-muted sm:flex-row sm:items-center">
          <span>© 2026 Görkem Altun</span>
          <span>{t.footer}</span>
          <Link
            href="/"
            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            {t.backHome}
            <ArrowUpRight size={13} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
