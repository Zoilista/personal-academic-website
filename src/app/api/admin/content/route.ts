
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { validateContentPayload } from "@/lib/content-validation";
import type { ContentKind } from "@/types/content";

const contentTypes: ContentKind[] = [
  "ASSIGNMENT",
  "BLOG",
  "RESEARCH",
];

const publicationStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

type PublicationStatus = (typeof publicationStatuses)[number];

function isObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function validateMetadata(data: Record<string, unknown>) {
  const type = data.type;
  const slug = typeof data.slug === "string" ? data.slug.trim() : "";
  const publicationStatus = data.publicationStatus;
  const featured = data.featured ?? false;

  if (
    typeof type !== "string" ||
    !contentTypes.includes(type as ContentKind)
  ) {
    return { error: "Geçersiz içerik türü." };
  }

  if (
    !slug ||
    slug.length > 150 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  ) {
    return { error: "Geçerli bir URL adresi gir." };
  }

  if (
    typeof publicationStatus !== "string" ||
    !publicationStatuses.includes(publicationStatus as PublicationStatus)
  ) {
    return { error: "Geçersiz yayın durumu." };
  }

  if (typeof featured !== "boolean") {
    return { error: "Öne çıkarma değeri geçersiz." };
  }

  const validation = validateContentPayload(type as ContentKind, data);

  if (!validation.success) {
    return {
      error: "İçerik bilgilerini kontrol et.",
      details: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    };
  }

  return {
    value: {
      type: type as ContentKind,
      slug,
      status: publicationStatus as PublicationStatus,
      featured,
      translations: JSON.parse(JSON.stringify(validation.data)),
    },
  };
}

export async function GET() {
  await requireAdmin();

  const contents = await prisma.content.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      type: true,
      status: true,
      featured: true,
      createdAt: true,
      updatedAt: true,
      publishedAt: true,
    },
  });

  return NextResponse.json({ contents });
}

export async function POST(request: Request) {
  await requireAdmin();

  const body: unknown = await request.json().catch(() => null);

  if (!isObject(body)) {
    return NextResponse.json(
      { error: "Geçersiz istek verisi." },
      { status: 400 }
    );
  }

  const result = validateMetadata(body);

  if ("error" in result) {
    return NextResponse.json(result, { status: 400 });
  }

  try {
    const content = await prisma.content.create({
      data: {
        ...result.value,
        publishedAt:
          result.value.status === "PUBLISHED" ? new Date() : null,
      },
      select: {
        id: true,
        slug: true,
        type: true,
        status: true,
      },
    });

    return NextResponse.json(
      {
        message: "İçerik başarıyla oluşturuldu.",
        content,
      },
      { status: 201 }
    );
  } catch (error) {
    if (
      isObject(error) &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "Bu URL adresi zaten kullanılıyor." },
        { status: 409 }
      );
    }

    console.error("Content creation error:", error);

    return NextResponse.json(
      { error: "İçerik kaydedilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
