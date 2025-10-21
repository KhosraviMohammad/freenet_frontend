import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Mission from '@/models/Mission';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const mission = await Mission.findById(params.id);
    if (!mission) {
      return NextResponse.json({ error: 'ماموریت یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(mission);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت ماموریت' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const mission = await Mission.findByIdAndUpdate(params.id, body, { new: true });
    if (!mission) {
      return NextResponse.json({ error: 'ماموریت یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(mission);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی ماموریت' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const mission = await Mission.findByIdAndDelete(params.id);
    if (!mission) {
      return NextResponse.json({ error: 'ماموریت یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'ماموریت با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف ماموریت' }, { status: 500 });
  }
}
