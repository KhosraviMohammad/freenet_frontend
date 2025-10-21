import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Process from '@/models/Process';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const process = await Process.findById(params.id);
    if (!process) {
      return NextResponse.json({ error: 'فرآیند یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(process);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت فرآیند' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const process = await Process.findByIdAndUpdate(params.id, body, { new: true });
    if (!process) {
      return NextResponse.json({ error: 'فرآیند یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(process);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی فرآیند' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const process = await Process.findByIdAndDelete(params.id);
    if (!process) {
      return NextResponse.json({ error: 'فرآیند یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'فرآیند با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف فرآیند' }, { status: 500 });
  }
}
