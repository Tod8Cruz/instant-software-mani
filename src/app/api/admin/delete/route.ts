import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { deleteOrders } from '@/lib/db/queries';

export async function POST(request: NextRequest) {
  // Check authentication
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { ids } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ ok: true }); // No-op if no IDs
    }

    await deleteOrders(ids.map(Number));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to delete orders' },
      { status: 500 }
    );
  }
}
