/**
 * Database Migration Runner
 *
 * - migrations/ 디렉토리의 .sql 파일을 이름 순서대로 실행
 * - _migrations 테이블에 실행된 파일명을 기록하여 중복 실행 방지
 *
 * Run with: npm run db:migrate
 */

import { config } from 'dotenv';
import postgres from 'postgres';
import * as fs from 'fs';
import * as path from 'path';

config({ path: path.join(process.cwd(), '.env.local') });

async function runMigrations() {
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL environment variable is not set');
    process.exit(1);
  }

  const sql = postgres(process.env.DATABASE_URL);

  try {
    console.log('🔄 Connecting to database...');

    // 1) _migrations 테이블 생성 (최초 실행 시)
    await sql`
      CREATE TABLE IF NOT EXISTS _migrations (
        id SERIAL PRIMARY KEY,
        name TEXT UNIQUE NOT NULL,
        executed_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    // 2) 이미 실행된 마이그레이션 목록 조회
    const executed = await sql<{ name: string }[]>`
      SELECT name FROM _migrations ORDER BY name
    `;
    const executedSet = new Set(executed.map((r) => r.name));

    // 3) migrations/ 디렉토리에서 .sql 파일 읽기 (이름순 정렬)
    const migrationsDir = path.join(__dirname, 'migrations');
    if (!fs.existsSync(migrationsDir)) {
      console.log('⚠️  No migrations directory found');
      return;
    }

    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('ℹ️  No migration files found');
      return;
    }

    // 4) 미실행 마이그레이션 순서대로 실행
    let applied = 0;
    for (const file of files) {
      if (executedSet.has(file)) {
        console.log(`  ⏭  ${file} (already applied)`);
        continue;
      }

      const filePath = path.join(migrationsDir, file);
      const sqlContent = fs.readFileSync(filePath, 'utf-8');

      console.log(`  ▶  ${file} ...`);

      await sql.begin(async (tx: any) => {
        await tx.unsafe(sqlContent);
        await tx`INSERT INTO _migrations (name) VALUES (${file})`;
      });

      console.log(`  ✅ ${file}`);
      applied++;
    }

    if (applied === 0) {
      console.log('\n✅ Database is up to date');
    } else {
      console.log(`\n✅ Applied ${applied} migration(s)`);
    }

    // 5) 테이블 목록 확인
    const tables = await sql<{ table_name: string }[]>`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;
    console.log(`📋 Tables: ${tables.map((t) => t.table_name).join(', ')}`);

  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await sql.end();
    console.log('👋 Database connection closed');
  }
}

runMigrations();
