import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    // TODO: Implement database retrieval
    return NextResponse.json([]);
    return NextResponse.json(rewards);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت پاداش‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const reward = new Reward(body);
    await reward.save();
    return NextResponse.json(reward, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد پاداش' }, { status: 500 });
  }
}
