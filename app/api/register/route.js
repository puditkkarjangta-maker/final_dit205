import { NextResponse } from 'next/server';
// ใช้ PrismaClient จาก client ที่ generate ไว้ในโฟลเดอร์ app/generated/prisma
import { PrismaClient } from '@/app/generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, username, password } = body;
    console.log('API /api/register called', { email, username });

    if (!email || !username || !password) {
      return NextResponse.json({ error: 'กรุณากรอกข้อมูลให้ครบ' }, { status: 400 });
    }

    // ตรวจสอบว่า email มีในระบบแล้วหรือยัง
    const exist = await prisma.user.findUnique({ where: { email } });
    console.log('EXIST CHECK', !!exist);
    if (exist) {
      return NextResponse.json({ error: 'อีเมลนี้ถูกใช้ไปแล้ว' }, { status: 400 });
    }

    // hash password
    let hashed;
    try {
      hashed = await bcrypt.hash(password, 10);
    } catch (e) {
      console.error('BCRYPT ERROR:', e);
      return NextResponse.json({ error: 'การเข้ารหัสรหัสผ่านล้มเหลว' }, { status: 500 });
    }

    // create user
    let newUser;
    try {
      newUser = await prisma.user.create({
        data: {
          email,
          name: username,
          password: hashed,
        },
      });
    } catch (e) {
      console.error('PRISMA CREATE ERROR:', e);
      return NextResponse.json({ error: 'บันทึกข้อมูลไม่สำเร็จ' }, { status: 500 });
    }
    console.log('USER CREATED', newUser);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('API ERROR:', e);
    return NextResponse.json({ error: 'สมัครไม่สำเร็จ: ' + e.message }, { status: 500 });
  }
}
