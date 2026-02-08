import { NextRequest, NextResponse } from 'next/server';
import { uploadToR2 } from '@/lib/storage/r2';
import { createOrder, getUserByEmail } from '@/lib/db/queries';
import { auth } from '@/lib/auth/auth';

// Configure route to accept larger bodies (for base64 images)
export const runtime = 'nodejs';
export const maxDuration = 60; // 60 seconds timeout

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { ok: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user from DB
    const user = await getUserByEmail(session.user.email);

    const body = await request.json();
    const { userName, platform, orderId, productName, imageBase64 } = body;

    // Validate required fields
    if (!imageBase64) {
      return NextResponse.json(
        { ok: false, error: '이미지가 누락되었습니다.' },
        { status: 400 }
      );
    }

    // Extract base64 data
    const base64Data = String(imageBase64).split(',')[1];
    if (!base64Data) {
      return NextResponse.json(
        { ok: false, error: '유효하지 않은 이미지 데이터입니다.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(base64Data, 'base64');

    // Sanitize filename components (same as original)
    const safeOrder = String(orderId || 'noorder').replace(/[^a-zA-Z0-9_-]/g, '') || 'noorder';
    const safeName = String(userName || 'NoName').replace(
      /[^a-zA-Z0-9가-힣_-]/g,
      ''
    );
    const safeProduct = String(productName || 'custom')
      .replace(/[\/\\?%*:|"<>]/g, '_')
      .trim()
      .slice(0, 80);

    const timestamp = Date.now();
    const key = `${safeOrder}_${safeName}/${safeProduct}_${timestamp}.png`;

    // Upload to R2
    await uploadToR2(key, buffer, 'image/png');

    // Save to database
    const combinedInfo = `${platform || '-'} | ${userName || '-'} | ${orderId || '-'} | ${productName || '-'}`;
    await createOrder({
      orderId: combinedInfo,
      side: 'final',
      r2Key: key,
      userId: user?.id,
    });

    return NextResponse.json({ ok: true, key }, { status: 200 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : '업로드 실패',
      },
      { status: 500 }
    );
  }
}
