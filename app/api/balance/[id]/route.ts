import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Balance from '@/models/Balance';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const balance = await Balance.findById(params.id).populate('userId');
    if (!balance) {
      return NextResponse.json({ error: 'تراز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(balance);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت تراز' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const balance = await Balance.findByIdAndUpdate(params.id, body, { new: true });
    if (!balance) {
      return NextResponse.json({ error: 'تراز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(balance);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی تراز' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const balance = await Balance.findByIdAndDelete(params.id);
    if (!balance) {
      return NextResponse.json({ error: 'تراز یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'تراز با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف تراز' }, { status: 500 });
  }
}
