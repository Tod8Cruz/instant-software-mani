import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { uploadToR2 } from '@/lib/storage/r2';

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const productId = formData.get('productId') as string | null;

    if (!file || !productId) {
      return NextResponse.json({ error: 'Missing file or productId' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split('.').pop() || 'png';
    const key = `product-thumbnails/${productId}_${Date.now()}.${ext}`;

    await uploadToR2(key, buffer, file.type || 'image/png');

    const imageUrl = `/api/admin/products/thumbnail?key=${encodeURIComponent(key)}`;

    return NextResponse.json({ url: imageUrl, key });
  } catch (error) {
    console.error('Thumbnail upload error:', error);
    return NextResponse.json({ error: 'Failed to upload thumbnail' }, { status: 500 });
  }
}
