import { sql } from './client';
import { Order } from '@/types/order';

/**
 * Create a new order record
 */
export async function createOrder(data: {
  orderId: string;
  side: string;
  r2Key: string;
}): Promise<Order> {
  const result = await sql<Order[]>`
    INSERT INTO results (order_id, side, r2_key, created_at, status)
    VALUES (${data.orderId}, ${data.side}, ${data.r2Key}, NOW(), 'pending')
    RETURNING *
  `;
  return result[0];
}

/**
 * Get all orders, optionally filtered by status
 */
export async function getOrders(
  limit: number = 500,
  status?: 'pending' | 'completed'
): Promise<Order[]> {
  if (status) {
    return await sql<Order[]>`
      SELECT * FROM results
      WHERE status = ${status}
      ORDER BY id DESC
      LIMIT ${limit}
    `;
  }

  return await sql<Order[]>`
    SELECT * FROM results
    ORDER BY id DESC
    LIMIT ${limit}
  `;
}

/**
 * Get a single order by ID
 */
export async function getOrderById(id: number): Promise<Order | null> {
  const result = await sql<Order[]>`
    SELECT * FROM results
    WHERE id = ${id}
  `;
  return result[0] || null;
}

/**
 * Update order status
 */
export async function updateOrderStatus(
  id: number,
  status: 'pending' | 'completed'
): Promise<void> {
  await sql`
    UPDATE results
    SET status = ${status}, updated_at = NOW()
    WHERE id = ${id}
  `;
}

/**
 * Delete orders by IDs
 */
export async function deleteOrders(ids: number[]): Promise<void> {
  if (ids.length === 0) return;

  await sql`
    DELETE FROM results
    WHERE id = ANY(${ids})
  `;
}

/**
 * Delete a single order
 */
export async function deleteOrder(id: number): Promise<void> {
  await sql`
    DELETE FROM results
    WHERE id = ${id}
  `;
}

/**
 * Count orders by status
 */
export async function countOrdersByStatus(): Promise<{
  pending: number;
  completed: number;
}> {
  const result = await sql<Array<{ status: string; count: string }>>`
    SELECT status, COUNT(*) as count
    FROM results
    GROUP BY status
  `;

  const counts = { pending: 0, completed: 0 };
  for (const row of result) {
    if (row.status === 'pending' || row.status === 'completed') {
      counts[row.status] = parseInt(row.count);
    }
  }

  return counts;
}
