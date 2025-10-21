import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Media from '@/models/Media';

export async function GET() {
  try {
    await connectDB();
    const media = await Media.find().populate('uploadedBy').sort({ createdAt: -1 });
    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت رسانه‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const media = new Media(body);
    await media.save();
    return NextResponse.json(media, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد رسانه' }, { status: 500 });
  }
}
