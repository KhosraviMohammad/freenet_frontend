import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Wallet from '@/models/Wallet';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const wallet = await Wallet.findById(params.id).populate('userId');
    if (!wallet) {
      return NextResponse.json({ error: 'کیف پول یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(wallet);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت کیف پول' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const wallet = await Wallet.findByIdAndUpdate(params.id, body, { new: true });
    if (!wallet) {
      return NextResponse.json({ error: 'کیف پول یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(wallet);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی کیف پول' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const wallet = await Wallet.findByIdAndDelete(params.id);
    if (!wallet) {
      return NextResponse.json({ error: 'کیف پول یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'کیف پول با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف کیف پول' }, { status: 500 });
  }
}
