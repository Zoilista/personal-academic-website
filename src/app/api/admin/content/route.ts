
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

const publicationStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];

export async function POST(request: Request) {
  await requireAdmin();

  const body: unknown = await request.json().catch(() => null);

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
  ) {
    return NextResponse.json(
      { error: "Geçersiz istek verisi." },
      { status: 400 }
    );
  }

  const data = body as Record<string, unknown>;

  const type = data.type;
  const slug =
    typeof data.slug === "string" ? data.slug.trim() : "";
  const publicationStatus = data.publicationStatus;
  const featured = data.featured ?? false;

  if (
    typeof type !== "string" ||
    !contentTypes.includes(type as ContentKind)
  ) {
    return NextResponse.json(
      { error: "Geçersiz içerik türü." },
      { status: 400 }
    );
  }

  if (
    !slug ||
    slug.length > 150 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  ) {
    return NextResponse.json(
      { error: "Geçerli bir URL adresi gir." },
      { status: 400 }
    );
  }

  if (
    typeof publicationStatus !== "string" ||
    !publicationStatuses.includes(publicationStatus)
  ) {
    return NextResponse.json(
      { error: "Geçersiz yayın durumu." },
      { status: 400 }
    );
  }

  if (typeof featured !== "boolean") {
    return NextResponse.json(
      { error: "Öne çıkarma değeri geçersiz." },
      { status: 400 }
    );
  }

  const validation = validateContentPayload(
    type as ContentKind,
    data
  );

  if (!validation.success) {
    return NextResponse.json(
      {
        error: "İçerik bilgilerini kontrol et.",
        details: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  try {
    const content = await prisma.content.create({
      data: {
        slug,
        type: type as ContentKind,
        status: publicationStatus as
          | "DRAFT"
          | "PUBLISHED"
          | "ARCHIVED",
        featured,
        translations: JSON.parse(JSON.stringify(validation.data)),
        publishedAt:
          publicationStatus === "PUBLISHED"
            ? new Date()
            : null,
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
      typeof error === "object" &&
      error !== null &&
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
