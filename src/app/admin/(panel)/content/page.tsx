
import Link from "next/link";
import {
  FileText,
  FlaskConical,
  BookOpen,
  NotebookPen,
  ArrowUpRight,
  Plus,
  Pencil,
} from "lucide-react";

import { prisma } from "@/lib/prisma";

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

const typeIcons: Record<string, typeof FileText> = {
  ASSIGNMENT: BookOpen,
  BLOG: NotebookPen,
  RESEARCH: FlaskConical,
};

function getTitle(translations: unknown) {
  if (
    typeof translations !== "object" ||
    translations === null ||
    !("tr" in translations)
  ) {
    return null;
  }

  const tr = translations.tr;

  if (
    typeof tr === "object" &&
    tr !== null &&
    "title" in tr &&
    typeof tr.title === "string"
  ) {
    return tr.title;
  }

  return null;
}

export default async function ContentManagementPage() {
  const [contents, total, published, drafts, archived] = await Promise.all([
    prisma.content.findMany({
      orderBy: { updatedAt: "desc" },
      take: 50,
      select: {
        id: true,
        slug: true,
        type: true,
        status: true,
        featured: true,
        updatedAt: true,
        translations: true,
      },
    }),
    prisma.content.count(),
    prisma.content.count({ where: { status: "PUBLISHED" } }),
    prisma.content.count({ where: { status: "DRAFT" } }),
    prisma.content.count({ where: { status: "ARCHIVED" } }),
  ]);

  const stats = [
    { label: "Toplam", value: total },
    { label: "Yayımlanan", value: published },
    { label: "Taslak", value: drafts },
    { label: "Arşiv", value: archived },
  ];

  return (
    <div>
      <header className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6aaf86]">
            Content Management
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">İçerikler</h1>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Araştırmalarını, ödevlerini ve blog yazılarını tek yerden yönet.
          </p>
        </div>

        <Link
          href="/admin/content/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d3930] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#294d40] dark:bg-[#a7e4c1] dark:text-[#1d3930] dark:hover:bg-[#8fd6ad]"
        >
          <Plus className="h-4 w-4" />
          Yeni içerik
        </Link>
      </header>

      <section className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-black/[0.07] bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {stat.label}
            </p>
            <p className="mt-3 text-2xl font-semibold tabular-nums">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:border-white/[0.08] dark:bg-white/[0.03]">
        <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-5 dark:border-white/[0.08]">
          <div>
            <h2 className="font-semibold">Tüm içerikler</h2>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Son 50 içerik kaydı
            </p>
          </div>

          <FileText className="h-5 w-5 text-[#6aaf86]" />
        </div>

        {contents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-black/[0.06] text-[11px] uppercase tracking-wider text-neutral-500 dark:border-white/[0.08]">
                  <th className="px-6 py-4 font-medium">İçerik</th>
                  <th className="px-6 py-4 font-medium">Tür</th>
                  <th className="px-6 py-4 font-medium">Durum</th>
                  <th className="px-6 py-4 font-medium">Son güncelleme</th>
                  <th className="px-6 py-4 font-medium">Öne çıkan</th>
                  <th className="px-6 py-4 text-right font-medium">İşlemler</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.07]">
                {contents.map((content) => {
                  const Icon = typeIcons[content.type] ?? FileText;
                  const title = getTitle(content.translations);

                  return (
                    <tr
                      key={content.id}
                      className="transition hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#a7e4c1]/15 text-[#6aaf86]">
                            <Icon className="h-4 w-4" />
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[240px] truncate text-sm font-medium">
                              {title || content.slug}
                            </p>
                            <p className="mt-1 max-w-[240px] truncate text-[11px] text-neutral-500">
                              /{content.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-neutral-600 dark:text-neutral-300">
                        {typeLabels[content.type] ?? content.type}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                            content.status === "PUBLISHED"
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : content.status === "DRAFT"
                                ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                                : "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400"
                          }`}
                        >
                          {statusLabels[content.status] ?? content.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-xs text-neutral-500">
                        {new Intl.DateTimeFormat("tr-TR", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }).format(content.updatedAt)}
                      </td>

                      <td className="px-6 py-5">
                        {content.featured ? (
                          <span className="text-xs font-medium text-[#6aaf86]">
                            Evet
                          </span>
                        ) : (
                          <span className="text-xs text-neutral-400">
                            Hayır
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex justify-end">
                          <Link
                            href={`/admin/content/${content.id}/edit`}
                            className="inline-flex items-center gap-2 rounded-lg border border-black/[0.08] px-3 py-2 text-xs font-medium transition hover:border-[#6aaf86] hover:text-[#6aaf86] dark:border-white/[0.1]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Düzenle
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-20 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#a7e4c1]/15">
              <FileText className="h-6 w-6 text-[#6aaf86]" />
            </div>

            <h3 className="font-semibold">Henüz içerik oluşturulmamış</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
              İlk araştırmanı, ödevini veya blog yazını eklediğinde burada
              görüntüleyebilirsin.
            </p>

            <Link
              href="/admin/content/new"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1d3930] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#294d40]"
            >
              <Plus className="h-4 w-4" />
              İlk içeriğini oluştur
            </Link>
          </div>
        )}
      </section>

      <div className="mt-5 flex items-center justify-between text-xs text-neutral-500">
        <span>İçerik kayıtları Prisma veritabanından getiriliyor.</span>
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-1 transition hover:text-[#6aaf86]"
        >
          Siteyi görüntüle
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
