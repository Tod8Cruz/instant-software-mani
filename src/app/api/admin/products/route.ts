import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { getAllProducts, createProduct, getProductById } from '@/lib/db/product-queries';

export async function GET() {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const products = await getAllProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, name, name_en, name_ja, image, width, height, default_color, type, slot_config, slots, sort_order, is_active } = body;

    if (!id || !name || !name_en || !name_ja || !image || !width || !height || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!/^[a-z0-9_]+$/.test(id)) {
      return NextResponse.json({ error: 'ID must contain only lowercase letters, numbers, and underscores' }, { status: 400 });
    }

    const existing = await getProductById(id);
    if (existing) {
      return NextResponse.json({ error: 'Product ID already exists' }, { status: 409 });
    }

    if (type === 'repeat' && !slot_config) {
      return NextResponse.json({ error: 'slot_config is required for repeat type' }, { status: 400 });
    }
    if (type === 'custom' && (!slots || !Array.isArray(slots) || slots.length === 0)) {
      return NextResponse.json({ error: 'slots array is required for custom type' }, { status: 400 });
    }

    const product = await createProduct({
      id,
      name,
      name_en,
      name_ja,
      image,
      width,
      height,
      default_color: default_color || '#000000',
      type,
      slot_config: type === 'repeat' ? slot_config : null,
      slots: type === 'custom' ? slots : null,
      sort_order: sort_order ?? 0,
      is_active: is_active ?? true,
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Failed to create product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
