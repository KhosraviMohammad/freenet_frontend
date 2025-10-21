import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Process from '@/models/Process';

export async function GET() {
  try {
    await connectDB();
    const processes = await Process.find().sort({ createdAt: -1 });
    return NextResponse.json(processes);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت فرآیندها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const process = new Process(body);
    await process.save();
    return NextResponse.json(process, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد فرآیند' }, { status: 500 });
  }
}
