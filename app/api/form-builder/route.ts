import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();
    // TODO: Implement database retrieval
    return NextResponse.json([]);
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
