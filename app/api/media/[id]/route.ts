import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Media from '@/models/Media';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const media = await Media.findById(params.id).populate('uploadedBy');
    if (!media) {
      return NextResponse.json({ error: 'رسانه یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت رسانه' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const media = await Media.findByIdAndUpdate(params.id, body, { new: true });
    if (!media) {
      return NextResponse.json({ error: 'رسانه یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی رسانه' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const media = await Media.findByIdAndDelete(params.id);
    if (!media) {
      return NextResponse.json({ error: 'رسانه یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'رسانه با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف رسانه' }, { status: 500 });
  }
}
