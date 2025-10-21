import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Report from '@/models/Report';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const report = await Report.findById(params.id).populate('generatedBy');
    if (!report) {
      return NextResponse.json({ error: 'گزارش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت گزارش' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const report = await Report.findByIdAndUpdate(params.id, body, { new: true });
    if (!report) {
      return NextResponse.json({ error: 'گزارش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی گزارش' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const report = await Report.findByIdAndDelete(params.id);
    if (!report) {
      return NextResponse.json({ error: 'گزارش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'گزارش با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف گزارش' }, { status: 500 });
  }
}
