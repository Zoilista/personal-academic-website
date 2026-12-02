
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

type RouteContext = {
  params: Promise<{ id: string }>;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  await requireAdmin();

  const { id } = await params;

  const content = await prisma.content.findUnique({
    where: { id },
    include: {
      files: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!content) {
    return NextResponse.json(
      { error: "İçerik bulunamadı." },
      { status: 404 }
    );
  }

  return NextResponse.json({ content });
}

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  await requireAdmin();

  const { id } = await params;
  const body: unknown = await request.json().catch(() => null);

  if (!isObject(body)) {
    return NextResponse.json(
      { error: "Geçersiz istek verisi." },
      { status: 400 }
    );
  }

  const existing = await prisma.content.findUnique({
    where: { id },
    select: {
      id: true,
      status: true,
      publishedAt: true,
    },
  });

  if (!existing) {
    return NextResponse.json(
      { error: "İçerik bulunamadı." },
      { status: 404 }
    );
  }

  const type = body.type;
  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const publicationStatus = body.publicationStatus;
  const featured = body.featured ?? false;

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
    !publicationStatuses.includes(publicationStatus as PublicationStatus)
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
    body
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
    const content = await prisma.content.update({
      where: { id },
      data: {
        slug,
        type: type as ContentKind,
        status: publicationStatus as PublicationStatus,
        featured,
        translations: JSON.parse(JSON.stringify(validation.data)),
        publishedAt:
          publicationStatus === "PUBLISHED"
            ? existing.publishedAt ?? new Date()
            : null,
      },
      select: {
        id: true,
        slug: true,
        type: true,
        status: true,
        featured: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      message: "İçerik başarıyla güncellendi.",
      content,
    });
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

    console.error("Content update error:", error);

    return NextResponse.json(
      { error: "İçerik güncellenirken bir hata oluştu." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: RouteContext
) {
  await requireAdmin();

  const { id } = await params;

  try {
    await prisma.content.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "İçerik başarıyla silindi.",
    });
  } catch (error) {
    if (
      isObject(error) &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        { error: "İçerik bulunamadı." },
        { status: 404 }
      );
    }

    console.error("Content deletion error:", error);

    return NextResponse.json(
      { error: "İçerik silinirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
