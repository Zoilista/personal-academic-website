
"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers3,
  MoveUpRight,
} from "lucide-react";
import Link from "next/link";

import Navbar from "@/components/layout/navbar";
import MathAIVisual from "@/components/ui/math-ai-visual";
import { useLanguage } from "@/components/providers/language-provider";
import { translations } from "@/data/translations";

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  const content = {
    en: {
      heroEyebrow: "Mathematics · Computer Science · Research",
      heroTitleFirst: "Thinking in",
      heroTitleSecond: "models.",
      heroTitleThird: "Building with",
      heroTitleFourth: "technology.",
      introduction:
        "I'm Görkem Altun. A mathematics and computer science student exploring the intersection of intelligent systems, software and scientific thinking.",
      introductionDetail:
        "This is where I document what I learn, investigate and build.",
      exploreWork: "Explore my work",
      scroll: "Scroll to explore",
      aboutEyebrow: "A little introduction",
      aboutTitle:
        "Mathematics gives me the models. Computer science gives me the systems. Research helps me understand what connects them.",
      aboutLink: "More about me",
      focusEyebrow: "Areas of interest",
      focusTitle: "What I explore.",
      focusAreas: [
        {
          number: "01",
          title: "Mathematics",
          description:
            "Exploring mathematical structures, modeling and the principles behind complex systems.",
          icon: GraduationCap,
        },
        {
          number: "02",
          title: "Computer Science",
          description:
            "Building software, understanding computational systems and solving problems through code.",
          icon: Code2,
        },
        {
          number: "03",
          title: "Artificial Intelligence",
          description:
            "Studying machine learning, language models and the evolving landscape of intelligent systems.",
          icon: BrainCircuit,
        },
      ],
      researchEyebrow: "Selected investigations",
      researchTitle: "Research & exploration.",
      allResearch: "All research",
      researchItems: [
        {
          category: "AI & SECURITY",
          title: "Understanding AI Security",
          description:
            "Technical investigations into artificial intelligence, model behavior and emerging security challenges.",
          status: "Research in progress",
          number: "01",
        },
        {
          category: "COMPUTER SCIENCE",
          title: "Systems & Software",
          description:
            "Exploring software architecture, computational thinking and the systems behind modern technology.",
          status: "Coming soon",
          number: "02",
        },
      ],
      recentEyebrow: "From my desk",
      recentTitle: "Notes, work & ideas.",
      recentWork: [
        {
          type: "Research",
          title: "Technical investigations",
          description: "Research notes, findings and technical reports.",
          href: "/research",
          icon: BookOpen,
        },
        {
          type: "Writing",
          title: "Ideas and observations",
          description: "Articles about technology, mathematics and learning.",
          href: "/blog",
          icon: Layers3,
        },
        {
          type: "Academics",
          title: "Coursework and projects",
          description: "Selected assignments and university projects.",
          href: "/assignments",
          icon: GraduationCap,
        },
      ],
      footer: "Built with curiosity and a scientific mindset.",
      footerLink: "Get to know me",
    },
    tr: {
      heroEyebrow: "Matematik · Bilgisayar Bilimleri · Araştırma",
      heroTitleFirst: "Modellerle",
      heroTitleSecond: "düşün.",
      heroTitleThird: "Teknolojiyle",
      heroTitleFourth: "inşa et.",
      introduction:
        "Ben Görkem Altun. Matematik ve bilgisayar bilimleri öğrencisiyim. Akıllı sistemler, yazılım ve bilimsel düşüncenin kesişiminde çalışıyorum.",
      introductionDetail:
        "Burada öğrendiklerimi, araştırdıklarımı ve geliştirdiklerimi paylaşıyorum.",
      exploreWork: "Çalışmalarımı keşfet",
      scroll: "Keşfetmek için kaydır",
      aboutEyebrow: "Kısaca kendimden",
      aboutTitle:
        "Matematik bana modelleri, bilgisayar bilimleri sistemleri sunuyor. Araştırma ise bunların arasındaki bağlantıları anlamama yardımcı oluyor.",
      aboutLink: "Hakkımda daha fazlası",
      focusEyebrow: "İlgi alanlarım",
      focusTitle: "Neler üzerinde çalışıyorum?",
      focusAreas: [
        {
          number: "01",
          title: "Matematik",
          description:
            "Matematiksel yapıları, modellemeyi ve karmaşık sistemlerin ardındaki ilkeleri inceliyorum.",
          icon: GraduationCap,
        },
        {
          number: "02",
          title: "Bilgisayar Bilimleri",
          description:
            "Yazılım geliştiriyor, hesaplamalı sistemleri anlamaya ve problemleri kodla çözmeye çalışıyorum.",
          icon: Code2,
        },
        {
          number: "03",
          title: "Yapay Zeka",
          description:
            "Makine öğrenmesi, dil modelleri ve akıllı sistemlerin gelişen dünyası üzerine çalışıyorum.",
          icon: BrainCircuit,
        },
      ],
      researchEyebrow: "Seçilmiş incelemeler",
      researchTitle: "Araştırma ve keşif.",
      allResearch: "Tüm araştırmalar",
      researchItems: [
        {
          category: "YAPAY ZEKA VE GÜVENLİK",
          title: "Yapay Zeka Güvenliğini Anlamak",
          description:
            "Yapay zeka, model davranışları ve ortaya çıkan güvenlik sorunları üzerine teknik incelemeler.",
          status: "Araştırma devam ediyor",
          number: "01",
        },
        {
          category: "BİLGİSAYAR BİLİMLERİ",
          title: "Sistemler ve Yazılım",
          description:
            "Yazılım mimarisi, hesaplamalı düşünme ve modern teknolojinin arkasındaki sistemler üzerine çalışmalar.",
          status: "Yakında",
          number: "02",
        },
      ],
      recentEyebrow: "Çalışma masamdan",
      recentTitle: "Notlar, çalışmalar ve fikirler.",
      recentWork: [
        {
          type: "Araştırma",
          title: "Teknik incelemeler",
          description: "Araştırma notları, bulgular ve teknik raporlar.",
          href: "/research",
          icon: BookOpen,
        },
        {
          type: "Yazılar",
          title: "Fikirler ve gözlemler",
          description: "Teknoloji, matematik ve öğrenme üzerine yazılar.",
          href: "/blog",
          icon: Layers3,
        },
        {
          type: "Akademik",
          title: "Ders çalışmaları ve projeler",
          description: "Seçilmiş ödevler ve üniversite projeleri.",
          href: "/assignments",
          icon: GraduationCap,
        },
      ],
      footer: "Merak ve bilimsel düşünceyle geliştirildi.",
      footerLink: "Beni daha yakından tanı",
    },
  }[language];

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* HERO */}
        <section className="relative flex min-h-[680px] flex-col justify-center border-b border-border py-28 md:min-h-[760px]">
          <MathAIVisual
            className="pointer-events-none absolute right-0 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 text-foreground/70 opacity-80 lg:block"
          />

          <div className="relative z-10 max-w-4xl">
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                {content.heroEyebrow}
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-6xl md:text-7xl lg:text-[88px]">
              {content.heroTitleFirst}
              <br />
              <span className="text-muted">
                {content.heroTitleSecond}
              </span>
              <br />
              {content.heroTitleThird}
              <br className="sm:hidden" />{" "}
              <span className="text-accent">
                {content.heroTitleFourth}
              </span>
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-lg leading-8 text-muted">
                  {content.introduction}
                </p>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {content.introductionDetail}
                </p>
              </div>

              <Link
                href="/research"
                className="group flex w-fit shrink-0 items-center gap-3 border-b border-foreground pb-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {content.exploreWork}
                <ArrowDownRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </Link>
            </div>
          </div>

          <div className="absolute bottom-8 right-0 hidden items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-muted md:flex">
            <span>{content.scroll}</span>
            <span className="h-px w-8 bg-border" />
            <ArrowDownRight size={14} />
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="grid gap-8 border-b border-border py-20 md:grid-cols-[1fr_2fr] md:gap-20 md:py-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {content.aboutEyebrow}
            </p>
            <p className="mt-4 text-sm text-accent">
              01 / {t.navigation.about}
            </p>
          </div>

          <div>
            <h2 className="max-w-3xl text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">
              {content.aboutTitle}
            </h2>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {content.aboutLink}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="border-b border-border py-20 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {content.focusEyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {content.focusTitle}
              </h2>
            </div>

            <span className="text-xs text-muted">01 — 03</span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {content.focusAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="group flex flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <div className="mb-12 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      / {area.number}
                    </span>
                    <Icon
                      size={23}
                      strokeWidth={1.4}
                      className="text-muted transition-colors duration-300 group-hover:text-accent"
                    />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold tracking-tight">
                    {area.title}
                  </h3>

                  <p className="max-w-xs text-sm leading-7 text-muted">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* RESEARCH */}
        <section className="border-b border-border py-20 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {content.researchEyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {content.researchTitle}
              </h2>
            </div>

            <Link
              href="/research"
              className="group inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              {content.allResearch}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {content.researchItems.map((item) => (
              <article
                key={item.number}
                className="group flex min-h-[270px] flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-accent/60 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-muted">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {item.number}
                  </span>
                </div>

                <div className="mt-12">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs text-muted">
                    {item.status}
                  </span>
                  <MoveUpRight
                    size={18}
                    className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* RECENT WORK */}
        <section className="py-20 md:py-28">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {content.recentEyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {content.recentTitle}
            </h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {content.recentWork.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group grid gap-5 py-7 transition-colors sm:grid-cols-[60px_1fr_auto] sm:items-center sm:gap-8"
                >
                  <span className="font-mono text-xs text-muted">
                    0{index + 1}
                  </span>

                  <div className="flex items-start gap-5">
                    <Icon
                      size={21}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
                    />

                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {item.type}
                      </p>
                      <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={18}
                    className="hidden text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent sm:block"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-4 border-t border-border py-8 text-xs text-muted sm:flex-row sm:items-center">
          <span>© 2026 Görkem Altun</span>
          <span>{content.footer}</span>
          <Link
            href="/about"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            {content.footerLink}
            <ArrowUpRight size={13} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
