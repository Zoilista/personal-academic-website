
import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/auth";

export async function POST() {
  try {
    await deleteSession();

    return NextResponse.json({
      success: true,
      message: "Çıkış başarılı.",
    });
  } catch (error) {
    console.error("Admin logout error:", error);

    return NextResponse.json(
      { message: "Çıkış işlemi sırasında bir hata oluştu." },
      { status: 500 }
    );
  }
}
