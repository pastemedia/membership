import Database from '@tauri-apps/plugin-sql';

let db: Database | null = null;

export async function getDb() {
  if (db) return db;
  db = await Database.load('sqlite:membership.db');

  await db.execute(`
    CREATE TABLE IF NOT EXISTS membership_plans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      duration TEXT NOT NULL,
      price REAL NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS plan_benefits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      plan_id INTEGER NOT NULL,
      benefit_type TEXT NOT NULL,
      value TEXT NOT NULL,
      FOREIGN KEY (plan_id) REFERENCES membership_plans (id) ON DELETE CASCADE
    )
  `);

  return db;
}
