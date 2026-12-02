
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  FlaskConical,
  PenLine,
  Plus,
} from "lucide-react";

import { prisma } from "@/lib/prisma";

async function AdminDashboardContent() {
  const [total, published, drafts, archived, recentContent] =
    await Promise.all([
      prisma.content.count(),
      prisma.content.count({ where: { status: "PUBLISHED" } }),
      prisma.content.count({ where: { status: "DRAFT" } }),
      prisma.content.count({ where: { status: "ARCHIVED" } }),
      prisma.content.findMany({
        orderBy: { updatedAt: "desc" },
        take: 5,
        select: {
          id: true,
          slug: true,
          type: true,
          status: true,
          updatedAt: true,
        },
      }),
    ]);

  const stats = [
    {
      label: "Toplam içerik",
      value: total,
      icon: FileText,
      description: "Tüm içeriklerin",
    },
    {
      label: "Yayımlanan",
      value: published,
      icon: BookOpen,
      description: "Ziyaretçilere açık",
    },
    {
      label: "Taslaklar",
      value: drafts,
      icon: PenLine,
      description: "Üzerinde çalışılan",
    },
    {
      label: "Arşiv",
      value: archived,
      icon: FlaskConical,
      description: "Arşivlenmiş içerikler",
    },
  ];

  const typeLabels: Record<string, string> = {
    ASSIGNMENT: "Ödev",
    BLOG: "Blog",
    RESEARCH: "Araştırma",
  };

  const statusLabels: Record<string, string> = {
    DRAFT: "Taslak",
    PUBLISHED: "Yayımlandı",
    ARCHIVED: "Arşiv",
  };

  return (
    <div>
      <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6aaf86]">
            Private Workspace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Genel Bakış
          </h1>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            İçeriklerini ve akademik çalışmalarını buradan yönetebilirsin.
          </p>
        </div>

        <Link
          href="/admin/content/new"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1d3930] px-5 text-sm font-medium text-white transition hover:bg-[#294b3e] dark:bg-[#a7e4c1] dark:text-[#14271e] dark:hover:bg-[#91d6af]"
        >
          <Plus className="h-4 w-4" />
          Yeni içerik
        </Link>
      </header>

      <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-black/[0.07] bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.03]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </span>
                <Icon className="h-5 w-5 text-[#6aaf86]" />
              </div>

              <p className="text-3xl font-semibold tabular-nums">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:border-white/[0.08] dark:bg-white/[0.03]">
          <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-5 dark:border-white/[0.08]">
            <div>
              <h2 className="font-semibold">Son güncellenen içerikler</h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                En son düzenlediğin beş içerik
              </p>
            </div>

            <Link
              href="/admin/content"
              className="flex items-center gap-1 text-xs font-medium text-[#6aaf86] hover:underline"
            >
              Tümünü gör
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentContent.length > 0 ? (
            <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              {recentContent.map((content) => (
                <div
                  key={content.id}
                  className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {content.slug}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {typeLabels[content.type] ?? content.type}
                      {" · "}
                      {new Intl.DateTimeFormat("tr-TR", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }).format(content.updatedAt)}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-black/[0.07] px-3 py-1 text-xs dark:border-white/[0.1]">
                    {statusLabels[content.status] ?? content.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-14 text-center">
              <FileText className="mx-auto mb-3 h-8 w-8 text-neutral-400" />
              <p className="text-sm font-medium">Henüz içerik yok</p>
              <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                İlk içeriğini oluşturarak başlayabilirsin.
              </p>
            </div>
          )}
        </div>

        <aside className="rounded-2xl border border-black/[0.07] bg-white p-6 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <h2 className="font-semibold">Hızlı işlemler</h2>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Sık kullandığın işlemlere ulaş.
          </p>

          <div className="mt-6 space-y-3">
            <Link
              href="/admin/content/new"
              className="flex items-center gap-3 rounded-xl border border-black/[0.07] p-4 transition hover:border-[#6aaf86] dark:border-white/[0.08]"
            >
              <Plus className="h-5 w-5 text-[#6aaf86]" />
              <span className="text-sm font-medium">İçerik oluştur</span>
            </Link>

            <Link
              href="/admin/content"
              className="flex items-center gap-3 rounded-xl border border-black/[0.07] p-4 transition hover:border-[#6aaf86] dark:border-white/[0.08]"
            >
              <FileText className="h-5 w-5 text-[#6aaf86]" />
              <span className="text-sm font-medium">İçerikleri yönet</span>
            </Link>

            <Link
              href="/admin/content/new?type=RESEARCH"
              className="flex items-center gap-3 rounded-xl border border-black/[0.07] p-4 transition hover:border-[#6aaf86] dark:border-white/[0.08]"
            >
              <FlaskConical className="h-5 w-5 text-[#6aaf86]" />
              <span className="text-sm font-medium">Araştırma ekle</span>
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-20 rounded-2xl bg-neutral-200 dark:bg-white/[0.06]" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 rounded-2xl bg-neutral-200 dark:bg-white/[0.06]"
          />
        ))}
      </div>
      <div className="h-80 rounded-2xl bg-neutral-200 dark:bg-white/[0.06]" />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
