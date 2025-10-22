import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    // TODO: Implement database retrieval
    return NextResponse.json([]);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت ماموریت‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // TODO: Implement database connection and mission creation
    return NextResponse.json({ id: 'temp-id', ...body }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد ماموریت' }, { status: 500 });
  }
}
