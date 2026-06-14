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
    // Create members table with all required fields
    await connection.execute(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      email TEXT,
      gst_number TEXT,
      address TEXT,
      plan TEXT,
      status TEXT DEFAULT 'active',
      expiry_date DATETIME,
      joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    `);

    // Add standard B-tree indexes for performance on filtered queries
    await connection.execute(`CREATE INDEX IF NOT EXISTS idx_members_status ON members(status);`);
    await connection.execute(`CREATE INDEX IF NOT EXISTS idx_members_plan ON members(plan);`);
    await connection.execute(`CREATE INDEX IF NOT EXISTS idx_members_expiry ON members(expiry_date);`);
    await connection.execute(`CREATE INDEX IF NOT EXISTS idx_members_joined ON members(joined_at);`);

    // Create FTS5 virtual table for fast global search
    // We index: name, company, phone, gst_number, and a string version of id
    await connection.execute(`
    CREATE VIRTUAL TABLE IF NOT EXISTS members_fts USING fts5(
      name,
      company,
      phone,
      gst_number,
      member_id,
      content='members',
      content_rowid='id'
    );
    `);

    // Triggers to keep FTS in sync with members table

    // Insert trigger
    await connection.execute(`
    CREATE TRIGGER IF NOT EXISTS members_ai AFTER INSERT ON members BEGIN
      INSERT INTO members_fts(rowid, name, company, phone, gst_number, member_id)
      VALUES (new.id, new.name, new.company, new.phone, new.gst_number, CAST(new.id AS TEXT));
    END;
    `);

    // Delete trigger
    await connection.execute(`
    CREATE TRIGGER IF NOT EXISTS members_ad AFTER DELETE ON members BEGIN
      INSERT INTO members_fts(members_fts, rowid, name, company, phone, gst_number, member_id)
      VALUES('delete', old.id, old.name, old.company, old.phone, old.gst_number, CAST(old.id AS TEXT));
    END;
    `);

    // Update trigger
    await connection.execute(`
    CREATE TRIGGER IF NOT EXISTS members_au AFTER UPDATE ON members BEGIN
      INSERT INTO members_fts(members_fts, rowid, name, company, phone, gst_number, member_id)
      VALUES('delete', old.id, old.name, old.company, old.phone, old.gst_number, CAST(old.id AS TEXT));
      INSERT INTO members_fts(rowid, name, company, phone, gst_number, member_id)
      VALUES (new.id, new.name, new.company, new.phone, new.gst_number, CAST(new.id AS TEXT));
    END;
    `);

    console.log('Database initialized successfully');
  } catch (e) {
    console.error('Failed to initialize database', e);
  }
};
