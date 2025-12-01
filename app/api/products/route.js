import { NextResponse } from 'next/server';
import { PrismaClient } from '@/app/generated/prisma';

const prisma = new PrismaClient();

// GET /api/products  -> list สินค้าทั้งหมด
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: 'asc' },
    });
    return NextResponse.json({ success: true, products });
  } catch (e) {
    console.error('GET /api/products error:', e);
    return NextResponse.json(
      { success: false, error: 'ไม่สามารถดึงข้อมูลสินค้าได้' },
      { status: 500 }
    );
  }
}

// POST /api/products  -> create หรือ update (ถ้ามี id)
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      id,
      name,
      description,
      price,
      stock,
      category,
      imgUrl,
    } = body;

    if (!name || !price || !category) {
      return NextResponse.json(
        { success: false, error: 'กรุณากรอกชื่อ, ราคา และหมวดหมู่' },
        { status: 400 }
      );
    }

    const numericPrice = parseFloat(price);
    const numericStock = parseInt(stock ?? 0, 10) || 0;

    let product;
    if (id) {
      product = await prisma.product.update({
        where: { id: Number(id) },
        data: {
          name,
          description: description || null,
          price: numericPrice,
          stock: numericStock,
          category,
          imgUrl: imgUrl || null,
        },
      });
    } else {
      product = await prisma.product.create({
        data: {
          name,
          description: description || null,
          price: numericPrice,
          stock: numericStock,
          category,
          imgUrl: imgUrl || null,
        },
      });
    }

    return NextResponse.json({ success: true, product });
  } catch (e) {
    console.error('POST /api/products error:', e);
    return NextResponse.json(
      { success: false, error: 'ไม่สามารถบันทึกข้อมูลสินค้าได้' },
      { status: 500 }
    );
  }
}


