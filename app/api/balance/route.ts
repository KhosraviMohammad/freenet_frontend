import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Balance from '@/models/Balance';

export async function GET() {
  try {
    await connectDB();
    const balances = await Balance.find().populate('userId').sort({ createdAt: -1 });
    return NextResponse.json(balances);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت ترازها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const balance = new Balance(body);
    await balance.save();
    return NextResponse.json(balance, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد تراز' }, { status: 500 });
  }
}
