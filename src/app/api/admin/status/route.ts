import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { updateOrderStatus } from '@/lib/db/queries';

export async function POST(request: NextRequest) {
  // Check authentication
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status || !['pending', 'completed'].includes(status)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid parameters' },
        { status: 400 }
      );
    }

    await updateOrderStatus(Number(id), status);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Status update error:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to update status' },
      { status: 500 }
    );
  }
}
