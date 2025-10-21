import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Accounting from '@/models/Accounting';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const accounting = await Accounting.findById(params.id);
    if (!accounting) {
      return NextResponse.json({ error: 'تراکنش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(accounting);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت تراکنش' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const accounting = await Accounting.findByIdAndUpdate(params.id, body, { new: true });
    if (!accounting) {
      return NextResponse.json({ error: 'تراکنش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(accounting);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی تراکنش' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const accounting = await Accounting.findByIdAndDelete(params.id);
    if (!accounting) {
      return NextResponse.json({ error: 'تراکنش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'تراکنش با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف تراکنش' }, { status: 500 });
  }
}
