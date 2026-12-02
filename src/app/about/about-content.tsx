
"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Atom,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers3,
  Lightbulb,
  Terminal,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";

const interests = {
  en: [
    {
      number: "01",
      icon: Atom,
      title: "Mathematics",
      description:
        "Exploring mathematical structures, logical reasoning, and the models that help explain complex systems.",
    },
    {
      number: "02",
      icon: Code2,
      title: "Computer Science",
      description:
        "Building software, understanding algorithms, and turning abstract ideas into practical systems.",
    },
    {
      number: "03",
      icon: BrainCircuit,
      title: "Artificial Intelligence",
      description:
        "Learning how intelligent systems work through machine learning, language models, and computational methods.",
    },
    {
      number: "04",
      icon: Layers3,
      title: "Computational Modeling",
      description:
        "Connecting mathematics and programming to simulate, analyze, and understand real-world problems.",
    },
  ],
  tr: [
    {
      number: "01",
      icon: Atom,
      title: "Matematik",
      description:
        "Matematiksel yapıları, mantıksal akıl yürütmeyi ve karmaşık sistemleri açıklamaya yardımcı olan modelleri inceliyorum.",
    },
    {
      number: "02",
      icon: Code2,
      title: "Bilgisayar Bilimleri",
      description:
        "Yazılım geliştiriyor, algoritmaları anlamaya ve soyut fikirleri işlevsel sistemlere dönüştürmeye çalışıyorum.",
    },
    {
      number: "03",
      icon: BrainCircuit,
      title: "Yapay Zeka",
      description:
        "Makine öğrenmesi, dil modelleri ve hesaplamalı yöntemler aracılığıyla akıllı sistemlerin nasıl çalıştığını öğreniyorum.",
    },
    {
      number: "04",
      icon: Layers3,
      title: "Hesaplamalı Modelleme",
      description:
        "Gerçek dünya problemlerini simüle etmek, analiz etmek ve anlamak için matematik ile programlamayı bir araya getiriyorum.",
    },
  ],
};

const technologies = [
  "Python",
  "C / C++",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "SQL",
  "Machine Learning",
  "Data Analysis",
  "Git",
];

const principles = {
  en: [
    {
      number: "01",
      title: "Understand before building",
      description:
        "I value understanding the underlying problem before choosing a tool or writing code.",
    },
    {
      number: "02",
      title: "Connect theory with practice",
      description:
        "I enjoy taking mathematical and computational concepts beyond the classroom and testing them through projects.",
    },
    {
      number: "03",
      title: "Keep experimenting",
      description:
        "I see every project as an opportunity to explore an idea, learn something new, and improve my approach.",
    },
  ],
  tr: [
    {
      number: "01",
      title: "İnşa etmeden önce anla",
      description:
        "Bir araç seçmeden veya kod yazmadan önce problemin temelini anlamaya önem veriyorum.",
    },
    {
      number: "02",
      title: "Teori ile pratiği birleştir",
      description:
        "Matematiksel ve hesaplamalı kavramları sınıfın dışına taşıyıp projeler aracılığıyla denemekten keyif alıyorum.",
    },
    {
      number: "03",
      title: "Denemeye devam et",
      description:
        "Her projeyi bir fikri keşfetmek, yeni bir şey öğrenmek ve yaklaşımımı geliştirmek için fırsat olarak görüyorum.",
    },
  ],
};

const copy = {
  en: {
    eyebrow: "A little about me",
    titleFirst: "Curious about how things work.",
    titleSecond: "Driven to build them.",
    introduction:
      "I'm Görkem Altun, a Mathematics and Computer Science student interested in the intersection of mathematics, computation, and artificial intelligence.",
    introductionDetail:
      "I enjoy understanding the ideas behind technology as much as building with it. My goal is to develop a strong theoretical foundation while creating software and exploring computational approaches to complex problems.",
    explore: "Explore my work",
    currently: "Currently",
    academicBackground: "Academic background",
    degree: "Mathematics and Computer Science",
    university: "Necmettin Erbakan University",
    mainDirection: "Main direction",
    direction: "Mathematics · Computing · AI",
    interestsEyebrow: "What I explore",
    interestsTitle: "Areas of interest",
    interestsDescription:
      "These are the fields that shape my learning, projects, and curiosity.",
    approachEyebrow: "My approach",
    approachTitle:
      "From understanding a problem to building a solution.",
    approachDescription:
      "I believe meaningful technical work starts with asking the right questions. The process matters just as much as the result.",
    toolkitEyebrow: "Technical toolkit",
    toolkitTitle: "Tools I work with.",
    toolkitDescription:
      "A growing collection of languages, frameworks, and technical areas I use while learning and building projects.",
    nextEyebrow: "What's next",
    nextTitle: "There's always something new to understand.",
    nextDescription:
      "I'm continuously learning, experimenting, and documenting the process. Take a look at what I've been working on.",
    blog: "Read the blog",
    assignments: "View assignments",
    rights: "All rights reserved.",
  },
  tr: {
    eyebrow: "Biraz kendimden",
    titleFirst: "Nasıl çalıştıklarını merak ediyorum.",
    titleSecond: "İnşa etmeye odaklanıyorum.",
    introduction:
      "Ben Görkem Altun. Matematik ve Bilgisayar Bilimleri öğrencisiyim. Matematik, hesaplama ve yapay zekanın kesişiminde çalışmaya ilgi duyuyorum.",
    introductionDetail:
      "Teknolojiyi geliştirmek kadar arkasındaki fikirleri anlamaktan da keyif alıyorum. Amacım, güçlü bir teorik temel oluştururken yazılım geliştirmek ve karmaşık problemlere hesaplamalı yaklaşımlar keşfetmek.",
    explore: "Çalışmalarımı keşfet",
    currently: "Şu anda",
    academicBackground: "Akademik geçmiş",
    degree: "Matematik ve Bilgisayar Bilimleri",
    university: "Necmettin Erbakan Üniversitesi",
    mainDirection: "Ana odak",
    direction: "Matematik · Hesaplama · Yapay Zeka",
    interestsEyebrow: "Neler üzerine çalışıyorum?",
    interestsTitle: "İlgi alanlarım",
    interestsDescription:
      "Öğrenme sürecimi, projelerimi ve merakımı şekillendiren alanlar.",
    approachEyebrow: "Yaklaşımım",
    approachTitle:
      "Bir problemi anlamaktan çözüm geliştirmeye.",
    approachDescription:
      "Anlamlı teknik çalışmaların doğru soruları sormakla başladığına inanıyorum. Süreç, sonuç kadar önemli.",
    toolkitEyebrow: "Teknik araçlar",
    toolkitTitle: "Kullandığım teknolojiler.",
    toolkitDescription:
      "Öğrenirken ve projeler geliştirirken kullandığım programlama dilleri, araçlar ve teknik alanlar.",
    nextEyebrow: "Sırada ne var?",
    nextTitle: "Her zaman keşfedilecek yeni bir şey var.",
    nextDescription:
      "Öğrenmeye, denemeye ve süreci belgelemeye devam ediyorum. Üzerinde çalıştığım şeylere göz atabilirsin.",
    blog: "Blog yazılarını oku",
    assignments: "Ödevleri görüntüle",
    rights: "Tüm hakları saklıdır.",
  },
};

export default function AboutContent() {
  const { language } = useLanguage();

  const t = copy[language];
  const currentInterests = interests[language];
  const currentPrinciples = principles[language];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24 sm:px-10 lg:px-16 lg:pb-32 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {t.titleFirst}
              <span className="text-muted-foreground">
                {" "}{t.titleSecond}
              </span>
            </h1>

            <p className="mt-9 max-w-2xl text-lg leading-8 text-muted-foreground">
              {t.introduction}
            </p>

            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              {t.introductionDetail}
            </p>

            <Link
              href="/research"
              className="mt-10 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
            >
              {t.explore}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl border border-border/60" />
            <div className="relative overflow-hidden rounded-xl border border-border bg-secondary/50 p-8 sm:p-10">
              <div className="flex items-center justify-between">
                <GraduationCap
                  size={24}
                  className="text-muted-foreground"
                />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t.currently}
                </span>
              </div>

              <div className="mt-16">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t.academicBackground}
                </p>
                <h2 className="mt-4 text-2xl font-semibold leading-snug">
                  {t.degree}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {t.university}
                </p>
              </div>

              <div className="mt-12 border-t border-border pt-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t.mainDirection}
                </p>
                <p className="mt-3 text-sm font-medium">
                  {t.direction}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="border-y border-border bg-secondary/20">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.interestsEyebrow}
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.interestsTitle}
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              {t.interestsDescription}
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {currentInterests.map((interest) => {
              const Icon = interest.icon;

              return (
                <div
                  key={interest.number}
                  className="bg-background p-8 transition-colors hover:bg-secondary/40 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={23}
                      strokeWidth={1.5}
                      className="text-muted-foreground"
                    />
                    <span className="font-mono text-xs text-muted-foreground">
                      {interest.number}
                    </span>
                  </div>

                  <h3 className="mt-12 text-xl font-semibold">
                    {interest.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
                    {interest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Lightbulb
                size={19}
                className="text-muted-foreground"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.approachEyebrow}
              </p>
            </div>

            <h2 className="mt-6 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t.approachTitle}
            </h2>

            <p className="mt-6 max-w-md leading-7 text-muted-foreground">
              {t.approachDescription}
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {currentPrinciples.map((principle) => (
              <div
                key={principle.number}
                className="grid gap-4 py-8 sm:grid-cols-[60px_1fr]"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {principle.number}
                </span>

                <div>
                  <h3 className="text-lg font-semibold">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-border bg-secondary/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">
          <div>
            <div className="flex items-center gap-3">
              <Terminal
                size={19}
                className="text-muted-foreground"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.toolkitEyebrow}
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.toolkitTitle}
            </h2>

            <p className="mt-5 max-w-md leading-7 text-muted-foreground">
              {t.toolkitDescription}
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors hover:border-accent/70"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-16">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary/40 px-8 py-14 sm:px-14 sm:py-20">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-accent/20" />
          <div className="absolute -right-4 -top-12 h-40 w-40 rounded-full border border-accent/20" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.nextEyebrow}
            </p>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {t.nextTitle}
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-muted-foreground">
              {t.nextDescription}
            </p>

            <div className="mt-10 flex flex-wrap gap-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
              >
                {t.blog}
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/assignments"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.assignments}
                <ArrowDownRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
        © 2026 Görkem Altun. {t.rights}
      </footer>
    </main>
  );
}
