import { NextRequest, NextResponse } from 'next/server';
import { getFromR2 } from '@/lib/storage/r2';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');

    if (!key) {
      return NextResponse.json({ error: 'Missing key' }, { status: 400 });
    }

    if (!key.startsWith('product-thumbnails/')) {
      return NextResponse.json({ error: 'Invalid key' }, { status: 400 });
    }

    const { body, contentType } = await getFromR2(key);
    if (!body) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return new NextResponse(body, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Thumbnail fetch error:', error);
    return NextResponse.json({ error: 'Failed to load thumbnail' }, { status: 500 });
  }
}
