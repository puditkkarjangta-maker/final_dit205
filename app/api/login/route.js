import { NextResponse } from 'next/server';
import { PrismaClient } from '@/app/generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const body = await request.json();
    const { identifier, password } = body; // identifier = email หรือ username

    if (!identifier || !password) {
      return NextResponse.json(
        { error: 'กรุณากรอกอีเมล/ชื่อผู้ใช้ และรหัสผ่าน' },
        { status: 400 }
      );
    }

    // หา user จาก email หรือ name
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { name: identifier }],
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' },
        { status: 400 }
      );
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' },
        { status: 400 }
      );
    }

    // ตอนนี้ยังไม่ทำ session/next-auth คืนแค่ success ให้ฝั่ง client จัดการ redirect
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (e) {
    console.error('LOGIN API ERROR:', e);
    return NextResponse.json(
      { error: 'ไม่สามารถเข้าสู่ระบบได้: ' + e.message },
      { status: 500 }
    );
  }
}


