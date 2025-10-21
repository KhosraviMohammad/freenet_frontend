import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Accounting from '@/models/Accounting';

export async function GET() {
  try {
    await connectDB();
    const accounting = await Accounting.find().sort({ createdAt: -1 });
    return NextResponse.json(accounting);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت تراکنش‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const accounting = new Accounting(body);
    await accounting.save();
    return NextResponse.json(accounting, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد تراکنش' }, { status: 500 });
  }
}
