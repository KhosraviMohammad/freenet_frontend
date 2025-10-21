import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Point from '@/models/Point';

export async function GET() {
  try {
    await connectDB();
    const points = await Point.find().populate('userId').sort({ createdAt: -1 });
    return NextResponse.json(points);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت امتیازها' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const point = new Point(body);
    await point.save();
    return NextResponse.json(point, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در ایجاد امتیاز' }, { status: 500 });
  }
}
