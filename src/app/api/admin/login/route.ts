
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const username = body.username?.trim();
    const password = body.password;

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username ||
      !password ||
      username.length > 100 ||
      password.length > 200
    ) {
      return NextResponse.json(
        { message: "Geçersiz kullanıcı adı veya şifre." },
        { status: 400 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { username },
    });

    if (!admin) {
      return NextResponse.json(
        { message: "Kullanıcı adı veya şifre hatalı." },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.passwordHash
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Kullanıcı adı veya şifre hatalı." },
        { status: 401 }
      );
    }

    await createSession({
      adminId: admin.id,
      username: admin.username,
    });

    return NextResponse.json({
      success: true,
      message: "Giriş başarılı.",
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { message: "Giriş işlemi sırasında bir hata oluştu." },
      { status: 500 }
    );
  }
}
