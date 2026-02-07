/**
 * Database Migration Script
 *
 * This script creates the necessary database tables for the photo frame app.
 * Run with: npm run db:migrate
 */

import { config } from 'dotenv';
import postgres from 'postgres';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables from .env.local
config({ path: path.join(process.cwd(), '.env.local') });

async function runMigration() {
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL environment variable is not set');
    console.error('Please create a .env.local file with your Neon database URL');
    process.exit(1);
  }

  console.log('🔄 Connecting to database...');

  const sql = postgres(process.env.DATABASE_URL);

  try {
    // Read the schema file
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');

    console.log('📋 Running migration...');

    // Execute the entire schema file at once
    // This properly handles PostgreSQL functions with $$ delimiters
    try {
      await sql.unsafe(schema);
    } catch (error: any) {
      // If table already exists, that's okay
      if (error.code === '42P07') {
        console.log('ℹ️  Table already exists, skipping...');
      } else {
        throw error;
      }
    }

    console.log('✅ Migration completed successfully!');

    // Verify tables were created
    const tables = await sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'results'
    `;

    if (tables.length > 0) {
      console.log('✅ Table "results" created successfully');
    } else {
      console.warn('⚠️  Table "results" not found after migration');
    }

    // Check indexes
    const indexes = await sql`
      SELECT indexname
      FROM pg_indexes
      WHERE tablename = 'results'
    `;

    console.log(`✅ Created ${indexes.length} indexes`);

  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await sql.end();
    console.log('👋 Database connection closed');
  }
}

// Run migration
runMigration();
