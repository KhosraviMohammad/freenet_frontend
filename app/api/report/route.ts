import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Report from '@/models/Report';

export async function GET() {
  try {
    await connectDB();
    const reports = await Report.find().populate('generatedBy').sort({ createdAt: -1 });
    return NextResponse.json(reports);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت گزارش‌ها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const report = new Report(body);
    await report.save();
    return NextResponse.json(report, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد گزارش' }, { status: 500 });
  }
}
