
import { get } from "@vercel/blob";
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    slug: string;
    fileId: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { slug, fileId } = await params;
    const url = new URL(request.url);
    const shouldDownload =
      url.searchParams.get("download") === "1";

    const file = await prisma.contentFile.findFirst({
      where: {
        id: fileId,
        type: "PDF",
        content: {
          is: {
            slug,
            type: "ASSIGNMENT",
          },
        },
      },
      include: {
        content: {
          select: {
            type: true,
            status: true,
          },
        },
      },
    });

    if (!file || file.content.type !== "ASSIGNMENT") {
      return NextResponse.json(
        { error: "Dosya bulunamadı." },
        { status: 404 }
      );
    }

    if (file.content.status !== "PUBLISHED") {
      const session = await getSession();

      if (!session) {
        return NextResponse.json(
          { error: "Bu dosyaya erişim yetkin yok." },
          { status: 403 }
        );
      }
    }

    const result = await get(file.url, {
      access: "private",
      ifNoneMatch:
        request.headers.get("if-none-match") ?? undefined,
    });

    if (!result) {
      return NextResponse.json(
        { error: "PDF dosyası bulunamadı." },
        { status: 404 }
      );
    }

    if (result.statusCode === 304) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: result.blob.etag,
          "Cache-Control": "private, no-cache",
        },
      });
    }

    if (!result.stream) {
      return NextResponse.json(
        { error: "PDF içeriği okunamadı." },
        { status: 404 }
      );
    }

    const safeName = file.name.replace(/["\\\r\n]/g, "_");
    const disposition = shouldDownload
      ? "attachment"
      : "inline";

    return new NextResponse(result.stream, {
      status: result.statusCode,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${disposition}; filename="document.pdf"; filename*=UTF-8''${encodeURIComponent(safeName)}`,
        "X-Content-Type-Options": "nosniff",
        ETag: result.blob.etag,
        "Cache-Control": "private, no-cache",
      },
    });
  } catch (error) {
    console.error("Assignment PDF download error:", error);

    return NextResponse.json(
      { error: "PDF dosyası alınırken bir hata oluştu." },
      { status: 500 }
    );
  }
}
