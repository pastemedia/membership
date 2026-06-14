import Database from '@tauri-apps/plugin-sql';

let db: Database | null = null;

export const getDb = async (): Promise<Database> => {
  if (db) return db;
  try {
    db = await Database.load('sqlite:omega.db');
    return db;
  } catch (e) {
    console.error('Failed to load database', e);
    // Return a mock object to satisfy types in environments where tauri is missing (like build time/tests)
    return {
      execute: async () => {},
      select: async () => [],
    } as any;
  }
};

export const initDb = async () => {
  const connection = await getDb();

  try {
    await connection.execute(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      address TEXT,
      membership_type TEXT,
      status TEXT DEFAULT 'active',
      joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  } catch (e) {
    console.error('Failed to initialize database', e);
  }
};
