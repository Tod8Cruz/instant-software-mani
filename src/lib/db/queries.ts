import { sql } from './client';
import { Order, User } from '@/types/order';

// ==================
// User queries
// ==================

/**
 * Create or update a user (upsert on email)
 */
export async function upsertUser(
  email: string,
  name: string | null,
  image: string | null
): Promise<User> {
  const result = await sql<User[]>`
    INSERT INTO users (email, name, image)
    VALUES (${email}, ${name}, ${image})
    ON CONFLICT (email) DO UPDATE SET
      name = COALESCE(EXCLUDED.name, users.name),
      image = COALESCE(EXCLUDED.image, users.image)
    RETURNING *
  `;
  return result[0];
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await sql<User[]>`
    SELECT * FROM users WHERE email = ${email}
  `;
  return result[0] || null;
}

// ==================
// Order queries
// ==================

/**
 * Create a new order record
 */
export async function createOrder(data: {
  orderId: string;
  side: string;
  r2Key: string;
  userId?: number;
}): Promise<Order> {
  const result = await sql<Order[]>`
    INSERT INTO results (order_id, side, r2_key, created_at, status, user_id)
    VALUES (${data.orderId}, ${data.side}, ${data.r2Key}, NOW(), 'pending', ${data.userId ?? null})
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
 * Get orders by user ID (for mypage)
 */
export async function getOrdersByUserId(userId: number): Promise<Order[]> {
  return await sql<Order[]>`
    SELECT * FROM results
    WHERE user_id = ${userId}
    ORDER BY id DESC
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
