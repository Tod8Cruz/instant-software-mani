import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { getFromR2 } from '@/lib/storage/r2';

export async function GET(request: NextRequest) {
  // Check authentication
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key');
    const filename = searchParams.get('filename');

    if (!key) {
      return NextResponse.json(
        { error: 'Missing key parameter' },
        { status: 400 }
      );
    }

    // Get file from R2
    const { body, contentType } = await getFromR2(key);

    if (!body) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    // Determine filename
    const finalFilename = filename || key.split('/').pop() || 'download.png';
    const encodedFilename = encodeURIComponent(finalFilename);

    // Stream the file
    return new NextResponse(body, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename*=UTF-8''${encodedFilename}`,
      },
    });
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 }
    );
  }
}
