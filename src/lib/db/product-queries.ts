import { sql } from './client';
import { DbProduct } from '@/types/product';

/**
 * Get active products (for consumer pages)
 */
export async function getActiveProducts(): Promise<DbProduct[]> {
  return await sql<DbProduct[]>`
    SELECT * FROM products
    WHERE is_active = true
    ORDER BY sort_order ASC, id ASC
  `;
}

/**
 * Get all products (for admin)
 */
export async function getAllProducts(): Promise<DbProduct[]> {
  return await sql<DbProduct[]>`
    SELECT * FROM products
    ORDER BY sort_order ASC, id ASC
  `;
}

/**
 * Get a single product by ID
 */
export async function getProductById(id: string): Promise<DbProduct | null> {
  const result = await sql<DbProduct[]>`
    SELECT * FROM products WHERE id = ${id}
  `;
  return result[0] || null;
}

/**
 * Create a new product
 */
export async function createProduct(data: {
  id: string;
  name: string;
  name_en: string;
  name_ja: string;
  image: string;
  width: number;
  height: number;
  default_color: string;
  type: 'repeat' | 'custom';
  slot_config?: object | null;
  slots?: object[] | null;
  sort_order: number;
  is_active: boolean;
}): Promise<DbProduct> {
  const result = await sql<DbProduct[]>`
    INSERT INTO products (id, name, name_en, name_ja, image, width, height, default_color, type, slot_config, slots, sort_order, is_active)
    VALUES (
      ${data.id},
      ${data.name},
      ${data.name_en},
      ${data.name_ja},
      ${data.image},
      ${data.width},
      ${data.height},
      ${data.default_color},
      ${data.type},
      ${data.slot_config ? sql.json(data.slot_config as any) : null},
      ${data.slots ? sql.json(data.slots as any) : null},
      ${data.sort_order},
      ${data.is_active}
    )
    RETURNING *
  `;
  return result[0];
}

/**
 * Update a product
 */
export async function updateProduct(
  id: string,
  data: {
    name?: string;
    name_en?: string;
    name_ja?: string;
    image?: string;
    width?: number;
    height?: number;
    default_color?: string;
    type?: 'repeat' | 'custom';
    slot_config?: object | null;
    slots?: object[] | null;
    sort_order?: number;
    is_active?: boolean;
  }
): Promise<DbProduct | null> {
  const result = await sql<DbProduct[]>`
    UPDATE products SET
      name = COALESCE(${data.name ?? null}, name),
      name_en = COALESCE(${data.name_en ?? null}, name_en),
      name_ja = COALESCE(${data.name_ja ?? null}, name_ja),
      image = COALESCE(${data.image ?? null}, image),
      width = COALESCE(${data.width ?? null}, width),
      height = COALESCE(${data.height ?? null}, height),
      default_color = COALESCE(${data.default_color ?? null}, default_color),
      type = COALESCE(${data.type ?? null}, type),
      slot_config = ${data.slot_config !== undefined ? (data.slot_config ? sql.json(data.slot_config as any) : null) : sql`slot_config`},
      slots = ${data.slots !== undefined ? (data.slots ? sql.json(data.slots as any) : null) : sql`slots`},
      sort_order = COALESCE(${data.sort_order ?? null}, sort_order),
      is_active = COALESCE(${data.is_active ?? null}, is_active)
    WHERE id = ${id}
    RETURNING *
  `;
  return result[0] || null;
}

/**
 * Delete a product
 */
export async function deleteProduct(id: string): Promise<void> {
  await sql`DELETE FROM products WHERE id = ${id}`;
}
