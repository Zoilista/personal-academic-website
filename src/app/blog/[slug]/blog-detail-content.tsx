
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  FileText,
} from "lucide-react";

import Navbar from "@/components/layout/navbar";
import { useLanguage } from "@/components/providers/language-provider";
import ContentRenderer from "@/components/research/content-renderer";
import type { BlogPost } from "@/data/blog";

const copy = {
  en: {
    back: "Back to blog",
    readTime: "min read",
    contentPreparing: "Content is being prepared.",
    articleSoon: "This article will be available soon.",
    backToPosts: "Back to all posts",
    about: "About this article",
    partOf: "Part of the",
    collection: "collection.",
    footer: "All rights reserved.",
  },
  tr: {
    back: "Blog sayfasına dön",
    readTime: "dk okuma",
    contentPreparing: "İçerik hazırlanıyor.",
    articleSoon: "Bu yazı yakında yayınlanacak.",
    backToPosts: "Tüm yazılara dön",
    about: "Bu yazı hakkında",
    partOf: "",
    collection: "koleksiyonunun bir parçası.",
    footer: "Tüm hakları saklıdır.",
  },
};

export default function BlogDetailContent({
  post,
}: {
  post: BlogPost;
}) {
  const { language } = useLanguage();

  const t = copy[language];
  const content = post.translations[language];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <article className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        <header className="mx-auto mt-16 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full border border-border px-3 py-1.5 font-medium text-foreground">
              {content.category}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} />
              {post.publishedAt}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={14} />
              {post.readingTime} {t.readTime}
            </span>
          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>

          <p className="mt-7 text-lg leading-8 text-muted">
            {content.excerpt}
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-3 py-1.5 text-xs text-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {post.coverImage && (
          <div className="relative mx-auto mt-14 aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl border border-border">
            <Image
              src={post.coverImage}
              alt={content.title}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mx-auto mt-16 grid max-w-5xl gap-14 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0">
            {content.content.length > 0 ? (
              <ContentRenderer blocks={content.content} />
            ) : (
              <div className="rounded-xl border border-dashed border-border p-8 text-center">
                <FileText
                  size={24}
                  className="mx-auto text-muted"
                />

                <p className="mt-4 font-medium">
                  {t.contentPreparing}
                </p>

                <p className="mt-2 text-sm text-muted">
                  {t.articleSoon}
                </p>
              </div>
            )}

            <div className="mt-16 border-t border-border pt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
              >
                <ArrowLeft size={16} />
                {t.backToPosts}
              </Link>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 border-l border-border pl-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                {t.about}
              </p>

              <p className="mt-5 text-sm leading-6 text-muted">
                {t.partOf} {content.category} {t.collection}
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs text-muted">
                <Clock3 size={14} />
                {post.readingTime} {t.readTime}
              </div>
            </div>
          </aside>
        </div>
      </article>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted">
        © 2026 Görkem Altun. {t.footer}
      </footer>
    </main>
  );
}
