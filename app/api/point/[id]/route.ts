import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Point from '@/models/Point';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const point = await Point.findById(params.id).populate('userId');
    if (!point) {
      return NextResponse.json({ error: 'امتیاز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(point);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت امتیاز' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const point = await Point.findByIdAndUpdate(params.id, body, { new: true });
    if (!point) {
      return NextResponse.json({ error: 'امتیاز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(point);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی امتیاز' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const point = await Point.findByIdAndDelete(params.id);
    if (!point) {
      return NextResponse.json({ error: 'امتیاز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'امتیاز با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف امتیاز' }, { status: 500 });
  }
}
