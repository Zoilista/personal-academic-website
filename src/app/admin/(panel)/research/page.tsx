
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowUpRight,
  BookOpen,
  FilePlus2,
  FlaskConical,
  Pencil,
  Search,
} from "lucide-react";

import { prisma } from "@/lib/prisma";

const statusLabels: Record<string, string> = {
  DRAFT: "Taslak",
  PUBLISHED: "Yayımlandı",
  ARCHIVED: "Arşiv",
};

function getTitle(translations: unknown) {
  if (
    typeof translations !== "object" ||
    translations === null ||
    !("tr" in translations)
  ) {
    return "Başlıksız araştırma";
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

  return "Başlıksız araştırma";
}

async function ResearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const status = params.status ?? "ALL";

  const contents = await prisma.content.findMany({
    where: {
      type: "RESEARCH",
      ...(status !== "ALL" && statusLabels[status]
        ? { status: status as "DRAFT" | "PUBLISHED" | "ARCHIVED" }
        : {}),
      ...(query
        ? {
            OR: [
              { slug: { contains: query, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      status: true,
      featured: true,
      updatedAt: true,
      translations: true,
    },
  });

  const counts = await prisma.content.groupBy({
    by: ["status"],
    where: { type: "RESEARCH" },
    _count: { _all: true },
  });

  const total = counts.reduce((sum, item) => sum + item._count._all, 0);
  const published = counts.find((item) => item.status === "PUBLISHED")?._count._all ?? 0;
  const drafts = counts.find((item) => item.status === "DRAFT")?._count._all ?? 0;
  const archived = counts.find((item) => item.status === "ARCHIVED")?._count._all ?? 0;

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6aaf86]">
            Content Management
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Araştırmalar</h1>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Akademik çalışmalarını ve araştırma içeriklerini yönet.
          </p>
        </div>

        <Link
          href="/admin/content/new"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1d3930] px-5 text-sm font-medium text-white transition hover:bg-[#294b3e] dark:bg-[#a7e4c1] dark:text-[#14271e]"
        >
          <FilePlus2 className="h-4 w-4" />
          Yeni araştırma
        </Link>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Toplam araştırma", value: total, icon: FlaskConical },
          { label: "Yayımlanan", value: published, icon: BookOpen },
          { label: "Taslak", value: drafts, icon: Pencil },
          { label: "Arşiv", value: archived, icon: ArrowUpRight },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-black/[0.07] bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-neutral-500">{item.label}</p>
              <item.icon className="h-5 w-5 text-[#6aaf86]" />
            </div>
            <p className="mt-4 text-3xl font-semibold tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-black/[0.07] bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.03]">
        <form className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              name="q"
              defaultValue={query}
              placeholder="URL adresinde ara..."
              className="h-11 w-full rounded-xl border border-black/[0.08] bg-transparent pl-10 pr-4 text-sm outline-none focus:border-[#6aaf86] dark:border-white/[0.1]"
            />
          </div>

          <select
            name="status"
            defaultValue={status}
            className="h-11 rounded-xl border border-black/[0.08] bg-transparent px-4 text-sm outline-none focus:border-[#6aaf86] dark:border-white/[0.1]"
          >
            <option value="ALL">Tüm durumlar</option>
            <option value="PUBLISHED">Yayımlandı</option>
            <option value="DRAFT">Taslak</option>
            <option value="ARCHIVED">Arşiv</option>
          </select>

          <button
            type="submit"
            className="h-11 rounded-xl bg-[#1d3930] px-5 text-sm font-medium text-white dark:bg-[#a7e4c1] dark:text-[#14271e]"
          >
            Filtrele
          </button>
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:border-white/[0.08] dark:bg-white/[0.03]">
        <div className="border-b border-black/[0.07] px-6 py-5 dark:border-white/[0.08]">
          <h2 className="font-semibold">Araştırma kayıtları</h2>
          <p className="mt-1 text-xs text-neutral-500">
            {contents.length} kayıt listeleniyor
          </p>
        </div>

        {contents.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <FlaskConical className="mx-auto h-9 w-9 text-neutral-400" />
            <h3 className="mt-4 font-medium">Araştırma bulunamadı</h3>
            <p className="mt-2 text-sm text-neutral-500">
              Arama veya filtre kriterlerini değiştirebilirsin.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
            {contents.map((content) => (
              <article
                key={content.id}
                className="flex flex-col gap-4 px-6 py-5 transition hover:bg-black/[0.015] sm:flex-row sm:items-center sm:justify-between dark:hover:bg-white/[0.02]"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-medium">
                      {getTitle(content.translations)}
                    </h3>
                    {content.featured && (
                      <span className="rounded-full bg-[#a7e4c1]/20 px-2.5 py-1 text-[10px] font-semibold text-[#4b956b]">
                        Öne çıkan
                      </span>
                    )}
                  </div>

                  <p className="mt-1 truncate text-xs text-neutral-500">
                    /research/{content.slug}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                    <span
                      className={`rounded-full px-2.5 py-1 ${
                        content.status === "PUBLISHED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : content.status === "ARCHIVED"
                            ? "bg-neutral-500/10 text-neutral-500"
                            : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {statusLabels[content.status] ?? content.status}
                    </span>
                    <span>
                      Güncelleme:{" "}
                      {new Date(content.updatedAt).toLocaleDateString("tr-TR")}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/admin/content/${content.id}/edit`}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-black/[0.08] px-3 text-xs font-medium transition hover:border-[#6aaf86] dark:border-white/[0.1]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Düzenle
                  </Link>

                  <Link
                    href={`/research/${content.slug}`}
                    target="_blank"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.08] text-neutral-500 transition hover:border-[#6aaf86] hover:text-[#6aaf86] dark:border-white/[0.1]"
                    aria-label="Araştırmayı görüntüle"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function AdminResearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-neutral-500">
          Araştırmalar yükleniyor...
        </div>
      }
    >
      <ResearchContent searchParams={searchParams} />
    </Suspense>
  );
}
