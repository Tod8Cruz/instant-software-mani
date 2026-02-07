/**
 * Database client using Neon (PostgreSQL)
 *
 * Neon is a serverless Postgres platform that's fully compatible with PostgreSQL.
 * We use the 'postgres' library for simple, efficient connections.
 */

import postgres from 'postgres';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

// Create a single connection pool
export const sql = postgres(process.env.DATABASE_URL, {
  // Connection pool settings
  max: 10, // Maximum connections in pool
  idle_timeout: 20, // Close idle connections after 20 seconds
  connect_timeout: 10, // Connection timeout
});

// Helper to check database connection
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await sql`SELECT 1`;
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

// Export a function to close the connection (for cleanup)
export async function closeDatabase() {
  await sql.end();
}
