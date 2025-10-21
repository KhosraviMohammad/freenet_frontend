import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import FormBuilder from '@/models/FormBuilder';

export async function GET() {
  try {
    await connectDB();
    const forms = await FormBuilder.find().sort({ createdAt: -1 });
    return NextResponse.json(forms);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت فرم‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const form = new FormBuilder(body);
    await form.save();
    return NextResponse.json(form, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد فرم' }, { status: 500 });
  }
}
