import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Reward from '@/models/Reward';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const reward = await Reward.findById(params.id);
    if (!reward) {
      return NextResponse.json({ error: 'پاداش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(reward);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت پاداش' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const body = await request.json();
    const reward = await Reward.findByIdAndUpdate(params.id, body, { new: true });
    if (!reward) {
      return NextResponse.json({ error: 'پاداش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(reward);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در به‌روزرسانی پاداش' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const reward = await Reward.findByIdAndDelete(params.id);
    if (!reward) {
      return NextResponse.json({ error: 'پاداش یافت نشد' }, { status: 404 });
    }
    return NextResponse.json({ message: 'پاداش با موفقیت حذف شد' });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف پاداش' }, { status: 500 });
  }
}
