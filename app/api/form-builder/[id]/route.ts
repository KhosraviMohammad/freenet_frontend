import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import FormBuilder from '@/models/FormBuilder';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const form = await FormBuilder.findById(params.id);
    if (!form) {
      return NextResponse.json({ error: 'فرم یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(form);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت فرم' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const form = await FormBuilder.findByIdAndUpdate(params.id, body, { new: true });
    if (!form) {
      return NextResponse.json({ error: 'فرم یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(form);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی فرم' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const form = await FormBuilder.findByIdAndDelete(params.id);
    if (!form) {
      return NextResponse.json({ error: 'فرم یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'فرم با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف فرم' }, { status: 500 });
  }
}
