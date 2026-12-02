
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Search,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";
import type { BlogPost } from "@/data/blog";

type BlogContentProps = {
  blogPosts: BlogPost[];
};

const copy = {
  en: {
    eyebrow: "Writing & Perspectives",
    titleFirst: "Ideas in",
    titleSecond: "progress.",
    description:
      "Notes, ideas and explorations across mathematics, computer science, artificial intelligence and technology.",
    featured: "Featured writing",
    featuredLabel: "01 / FEATURED",
    comingSoon: "Coming soon",
    archive: "The archive",
    recent: "Recent writing",
    search: "Search coming soon",
    all: "All posts",
    categories: [
      "Artificial Intelligence",
      "Computer Science",
      "Mathematics",
      "Technology",
    ],
    draft: "Draft",
    readTime: "min read",
    noPosts: "The first articles are currently being prepared.",
    noPostsDescription:
      "Technical notes, ideas and explorations will appear here as they are completed.",
    exploreFurther: "Explore further",
    lookingForResearch: "Looking for research?",
    researchDescription:
      "Explore my technical research and investigations.",
    exploreResearch: "Explore research",
    footer: "All rights reserved.",
  },
  tr: {
    eyebrow: "Yazılar ve Bakış Açıları",
    titleFirst: "Fikirler",
    titleSecond: "gelişiyor.",
    description:
      "Matematik, bilgisayar bilimleri, yapay zeka ve teknoloji alanlarındaki notlar, fikirler ve keşifler.",
    featured: "Öne çıkan yazı",
    featuredLabel: "01 / ÖNE ÇIKAN",
    comingSoon: "Yakında",
    archive: "Arşiv",
    recent: "Son yazılar",
    search: "Arama yakında",
    all: "Tüm yazılar",
    categories: [
      "Yapay Zeka",
      "Bilgisayar Bilimleri",
      "Matematik",
      "Teknoloji",
    ],
    draft: "Taslak",
    readTime: "dk okuma",
    noPosts: "İlk yazılar şu anda hazırlanıyor.",
    noPostsDescription:
      "Teknik notlar, fikirler ve incelemeler tamamlandıkça burada yayınlanacak.",
    exploreFurther: "Keşfetmeye devam et",
    lookingForResearch: "Araştırma mı arıyorsun?",
    researchDescription:
      "Teknik araştırmalarımı ve incelemelerimi keşfedebilirsin.",
    exploreResearch: "Araştırmaları keşfet",
    footer: "Tüm hakları saklıdır.",
  },
};

export default function BlogContent({
  blogPosts,
}: BlogContentProps) {
  const { language } = useLanguage();
  const t = copy[language];

  const publishedPosts = blogPosts.filter(
    (post) => post.status === "published"
  );

  const featuredPost = publishedPosts.find(
    (post) => post.featured
  );

  const recentPosts = publishedPosts
    .filter((post) => post.slug !== featuredPost?.slug)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    );

  const categories = [
    t.all,
    ...new Set(
      publishedPosts.map(
        (post) => post.translations[language].category
      )
    ),
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 sm:px-10 lg:px-16">
        <section className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {t.eyebrow}
            </span>
          </div>

          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {t.titleFirst}
            <br />
            <span className="text-muted">{t.titleSecond}</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {t.description}
          </p>
        </section>

        <section className="mt-20">
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <BookOpen size={17} className="text-accent" />
              <h2 className="text-sm font-semibold tracking-wide">
                {t.featured}
              </h2>
            </div>

            <span className="text-xs text-muted">
              {t.featuredLabel}
            </span>
          </div>

          {featuredPost ? (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group relative block overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/50 sm:p-10 lg:p-14"
            >
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl transition-colors group-hover:bg-accent/10" />

              <div className="relative grid gap-10 lg:grid-cols-[1fr_220px] lg:items-end">
                <div>
                  <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="rounded-full border border-border px-3 py-1.5">
                      {featuredPost.translations[language].category}
                    </span>
                    <span>{featuredPost.publishedAt}</span>
                  </div>

                  <h3 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-4xl lg:text-5xl">
                    {featuredPost.translations[language].title}
                  </h3>

                  <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
                    {featuredPost.translations[language].excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-muted">
                  <span>
                    {featuredPost.readingTime} {t.readTime}
                  </span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </Link>
          ) : (
            <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 sm:p-10 lg:p-14">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />

              <div className="relative">
                <span className="inline-flex rounded-full border border-border px-3 py-1.5 text-xs text-muted">
                  {t.comingSoon}
                </span>

                <h3 className="mt-8 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {t.noPosts}
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
                  {t.noPostsDescription}
                </p>
              </div>
            </div>
          )}
        </section>

        <section className="mt-24">
          <div className="flex flex-col gap-6 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {t.archive}
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                {t.recent}
              </h2>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted">
              <Search size={15} />
              <span>{t.search}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 py-7">
            {categories.map((category, index) => (
              <span
                key={category}
                className={`rounded-full border px-4 py-2 text-xs font-medium ${
                  index === 0
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted"
                }`}
              >
                {category}
              </span>
            ))}
          </div>

          {recentPosts.length > 0 ? (
            <div className="divide-y divide-border">
              {recentPosts.map((post, index) => {
                const content = post.translations[language];

                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group grid gap-4 py-8 sm:grid-cols-[60px_1fr_auto] sm:gap-8"
                  >
                    <span className="pt-1 text-sm tabular-nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                        <span className="font-medium text-accent">
                          {content.category}
                        </span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                        {content.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                        {content.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted sm:justify-end">
                      <Clock3 size={14} />
                      {post.readingTime} {t.readTime}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="border-y border-border py-12 text-center">
              <p className="text-sm text-muted">{t.noPosts}</p>
            </div>
          )}
        </section>

        <section className="mt-20 flex flex-col gap-5 rounded-2xl border border-border bg-secondary/40 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {t.exploreFurther}
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              {t.lookingForResearch}
            </h2>

            <p className="mt-2 text-sm text-muted">
              {t.researchDescription}
            </p>
          </div>

          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent"
          >
            {t.exploreResearch}
            <ArrowRight size={16} />
          </Link>
        </section>
      </div>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted">
        © 2026 Görkem Altun. {t.footer}
      </footer>
    </main>
  );
}
