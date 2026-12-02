
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Plus,
  Star,
} from "lucide-react";

import { prisma } from "@/lib/prisma";

function getTurkishTitle(value: unknown, fallback: string) {
  if (!value || typeof value !== "object") return fallback;

  const translations = value as Record<string, unknown>;
  const turkish = translations.tr;

  if (!turkish || typeof turkish !== "object") return fallback;

  const title = (turkish as Record<string, unknown>).title;

  return typeof title === "string" && title.trim()
    ? title.trim()
    : fallback;
}

function getTurkishCategory(value: unknown) {
  if (!value || typeof value !== "object") return null;

  const translations = value as Record<string, unknown>;
  const turkish = translations.tr;

  if (!turkish || typeof turkish !== "object") return null;

  const category = (turkish as Record<string, unknown>).category;

  return typeof category === "string" && category.trim()
    ? category.trim()
    : null;
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

const statusLabels: Record<string, string> = {
  DRAFT: "Taslak",
  PUBLISHED: "Yayımlandı",
  ARCHIVED: "Arşivlendi",
};

const statusStyles: Record<string, string> = {
  DRAFT: "bg-amber-50 text-amber-700",
  PUBLISHED: "bg-emerald-50 text-emerald-700",
  ARCHIVED: "bg-gray-100 text-gray-600",
};

async function BlogContent({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    category?: string;
  }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim().toLocaleLowerCase("tr-TR") ?? "";
  const selectedStatus = params.status ?? "ALL";
  const selectedCategory = params.category ?? "ALL";

  const [posts, statusCounts] = await Promise.all([
    prisma.content.findMany({
      where: {
        type: "BLOG",
      },
      orderBy: {
        updatedAt: "desc",
      },
      include: {
        files: {
          select: {
            id: true,
            type: true,
          },
        },
      },
    }),

    prisma.content.groupBy({
      by: ["status"],
      where: {
        type: "BLOG",
      },
      _count: {
        status: true,
      },
    }),
  ]);

  const counts = {
    ALL: posts.length,
    DRAFT: 0,
    PUBLISHED: 0,
    ARCHIVED: 0,
  };

  for (const item of statusCounts) {
    counts[item.status] = item._count.status;
  }

  const categories = Array.from(
    new Set(
      posts
        .map((post) => getTurkishCategory(post.translations))
        .filter((category): category is string => Boolean(category)),
    ),
  ).sort((a, b) => a.localeCompare(b, "tr"));

  const filteredPosts = posts.filter((post) => {
    const title = getTurkishTitle(
      post.translations,
      post.slug,
    ).toLocaleLowerCase("tr-TR");

    const category = getTurkishCategory(post.translations);

    const matchesQuery =
      !query ||
      title.includes(query) ||
      post.slug.toLocaleLowerCase("tr-TR").includes(query) ||
      category?.toLocaleLowerCase("tr-TR").includes(query);

    const matchesStatus =
      selectedStatus === "ALL" || post.status === selectedStatus;

    const matchesCategory =
      selectedCategory === "ALL" || category === selectedCategory;

    return matchesQuery && matchesStatus && matchesCategory;
  });

  const filters = [
    { value: "ALL", label: "Tümü", count: counts.ALL },
    { value: "PUBLISHED", label: "Yayımlanan", count: counts.PUBLISHED },
    { value: "DRAFT", label: "Taslaklar", count: counts.DRAFT },
    { value: "ARCHIVED", label: "Arşivlenen", count: counts.ARCHIVED },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            İçerik yönetimi
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
            Blog
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Blog yazılarını oluştur, düzenle ve yayın durumlarını takip et.
          </p>
        </div>

        <Link
          href="/admin/content/new"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 text-sm font-medium text-white transition hover:bg-gray-700"
        >
          <Plus size={16} />
          Yeni yazı
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            label: "Toplam yazı",
            value: counts.ALL,
            icon: BookOpen,
          },
          {
            label: "Yayımlanan",
            value: counts.PUBLISHED,
            icon: FileText,
          },
          {
            label: "Taslak",
            value: counts.DRAFT,
            icon: Star,
          },
          {
            label: "Arşivlenen",
            value: counts.ARCHIVED,
            icon: FileText,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <stat.icon size={17} className="text-gray-400" />
            </div>

            <p className="mt-3 text-2xl font-semibold text-gray-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="space-y-4 border-b border-gray-100 p-4 sm:p-5">
          <form
            action="/admin/blog"
            method="GET"
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="search"
              name="q"
              defaultValue={params.q}
              placeholder="Yazı başlığı, kategori veya slug ara..."
              className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 px-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-emerald-600"
            />

            <input
              type="hidden"
              name="status"
              value={selectedStatus}
            />

            <input
              type="hidden"
              name="category"
              value={selectedCategory}
            />

            <button
              type="submit"
              className="h-10 rounded-lg border border-gray-200 px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Ara
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = selectedStatus === filter.value;

              return (
                <Link
                  key={filter.value}
                  href={{
                    pathname: "/admin/blog",
                    query: {
                      ...(params.q ? { q: params.q } : {}),
                      ...(filter.value !== "ALL"
                        ? { status: filter.value }
                        : {}),
                      ...(selectedCategory !== "ALL"
                        ? { category: selectedCategory }
                        : {}),
                    },
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {filter.label} ({filter.count})
                </Link>
              );
            })}
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-gray-500">
                Kategori:
              </span>

              <Link
                href={{
                  pathname: "/admin/blog",
                  query: {
                    ...(params.q ? { q: params.q } : {}),
                    ...(selectedStatus !== "ALL"
                      ? { status: selectedStatus }
                      : {}),
                  },
                }}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  selectedCategory === "ALL"
                    ? "bg-emerald-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Tümü
              </Link>

              {categories.map((category) => (
                <Link
                  key={category}
                  href={{
                    pathname: "/admin/blog",
                    query: {
                      ...(params.q ? { q: params.q } : {}),
                      ...(selectedStatus !== "ALL"
                        ? { status: selectedStatus }
                        : {}),
                      category,
                    },
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    selectedCategory === category
                      ? "bg-emerald-700 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </Link>
              ))}
            </div>
          )}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <BookOpen
              size={30}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 text-sm font-semibold text-gray-900">
              Blog yazısı bulunamadı
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Arama veya filtre kriterlerini değiştirebilirsin.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredPosts.map((post) => {
              const title = getTurkishTitle(
                post.translations,
                post.slug,
              );

              const category = getTurkishCategory(post.translations);

              return (
                <div
                  key={post.id}
                  className="flex flex-col gap-4 p-4 transition hover:bg-gray-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-sm font-semibold text-gray-900">
                        {title}
                      </h2>

                      <span
                        className={`rounded-full px-2 py-1 text-[11px] font-medium ${
                          statusStyles[post.status] ??
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {statusLabels[post.status] ?? post.status}
                      </span>

                      {post.featured && (
                        <span className="rounded-full bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-700">
                          Öne çıkan
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
                      {category && <span>{category}</span>}
                      <span>{post.slug}</span>
                      <span>
                        Güncelleme: {formatDate(post.updatedAt)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/admin/content/${post.id}/edit`}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:bg-white"
                  >
                    Düzenle
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        <div className="border-t border-gray-100 px-5 py-3">
          <p className="text-xs text-gray-500">
            {filteredPosts.length} yazı gösteriliyor
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    category?: string;
  }>;
}) {
  return <BlogContent searchParams={searchParams} />;
}
