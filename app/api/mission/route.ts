import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    // TODO: Implement database retrieval
    return NextResponse.json([]);
    return NextResponse.json(missions);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت ماموریت‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const mission = new Mission(body);
    await mission.save();
    return NextResponse.json(mission, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد ماموریت' }, { status: 500 });
  }
}
