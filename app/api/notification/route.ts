import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Notification from '@/models/Notification';

export async function GET() {
  try {
    await connectDB();
    const notifications = await Notification.find().populate('recipients').sort({ createdAt: -1 });
    return NextResponse.json(notifications);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت اعلان‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const notification = new Notification(body);
    await notification.save();
    return NextResponse.json(notification, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد اعلان' }, { status: 500 });
  }
}
