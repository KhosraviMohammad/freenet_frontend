import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Notification from '@/models/Notification';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const notification = await Notification.findById(params.id).populate('recipients');
    if (!notification) {
      return NextResponse.json({ error: 'اعلان یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(notification);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت اعلان' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const notification = await Notification.findByIdAndUpdate(params.id, body, { new: true });
    if (!notification) {
      return NextResponse.json({ error: 'اعلان یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(notification);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی اعلان' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const notification = await Notification.findByIdAndDelete(params.id);
    if (!notification) {
      return NextResponse.json({ error: 'اعلان یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'اعلان با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف اعلان' }, { status: 500 });
  }
}
