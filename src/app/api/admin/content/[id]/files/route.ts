
import { del, put } from "@vercel/blob";
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

const MAX_FILE_SIZE = 4 * 1024 * 1024;

type RouteContext = {
  params: Promise<{ id: string }>;
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Bilinmeyen sunucu hatası.";
}

export async function POST(
  request: Request,
  { params }: RouteContext
) {
  try {
    await requireAdmin();

    const { id } = await params;

    const content = await prisma.content.findFirst({
      where: {
        id,
        type: "ASSIGNMENT",
      },
      select: {
        id: true,
      },
    });

    if (!content) {
      return NextResponse.json(
        { error: "Ödev bulunamadı." },
        { status: 404 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Bir PDF dosyası seçmelisin." },
        { status: 400 }
      );
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json(
        { error: "Yalnızca PDF dosyaları yüklenebilir." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error:
            "PDF dosyası boş olamaz ve 4 MB sınırını aşamaz.",
        },
        { status: 400 }
      );
    }

    const signature = new Uint8Array(
      await file.slice(0, 5).arrayBuffer()
    );

    const isPdf =
      signature[0] === 0x25 &&
      signature[1] === 0x50 &&
      signature[2] === 0x44 &&
      signature[3] === 0x46 &&
      signature[4] === 0x2d;

    if (!isPdf) {
      return NextResponse.json(
        {
          error:
            "Dosyanın geçerli bir PDF olduğundan emin ol.",
        },
        { status: 400 }
      );
    }

    const blob = await put(
      `assignments/${id}/${crypto.randomUUID()}.pdf`,
      file,
      {
        access: "private",
        contentType: "application/pdf",
        addRandomSuffix: true,
      }
    );

    try {
      const savedFile = await prisma.contentFile.create({
        data: {
          name: file.name,
          url: blob.url,
          type: "PDF",
          size: file.size,
          contentId: id,
        },
      });

      return NextResponse.json(
        {
          message: "PDF başarıyla yüklendi.",
          file: savedFile,
        },
        { status: 201 }
      );
    } catch (error) {
      await del(blob.url).catch((cleanupError) => {
        console.error(
          "Blob cleanup error:",
          cleanupError
        );
      });

      throw error;
    }
  } catch (error) {
    console.error("Assignment file upload error:", error);

    const details = getErrorMessage(error);

    return NextResponse.json(
      {
        error: `PDF yükleme hatası: ${details}`,
      },
      { status: 500 }
    );
  }
}
