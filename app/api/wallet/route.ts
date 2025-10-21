import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Wallet from '@/models/Wallet';

export async function GET() {
  try {
    await connectDB();
    const wallets = await Wallet.find().populate('userId').sort({ createdAt: -1 });
    return NextResponse.json(wallets);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت کیف پول‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const wallet = new Wallet(body);
    await wallet.save();
    return NextResponse.json(wallet, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد کیف پول' }, { status: 500 });
  }
}
