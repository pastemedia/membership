import Database from '@tauri-apps/plugin-sql';

let db: Database | null = null;

export const getDb = async () => {
  if (db) return db;
  db = await Database.load('sqlite:membership.db');

  // Initialize tables if they don't exist
  await db.execute(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      status TEXT NOT NULL,
      joined_date TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS memberships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      price REAL NOT NULL,
      status TEXT NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members (id)
    );

    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL,
      date TEXT NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members (id)
    );

    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members (id)
    );
  `);

  // Seed initial data if empty
  const memberCount: any[] = await db.select('SELECT COUNT(*) as count FROM members');
  if (memberCount[0].count === 0) {
    await db.execute(`
      INSERT INTO members (name, email, status, joined_date) VALUES
      ('John Doe', 'john@example.com', 'active', '2025-01-15'),
      ('Jane Smith', 'jane@example.com', 'active', '2025-02-10'),
      ('Bob Wilson', 'bob@example.com', 'expired', '2024-11-05'),
      ('Alice Brown', 'alice@example.com', 'active', '2025-03-01'),
      ('Charlie Davis', 'charlie@example.com', 'pending', '2025-03-05');

      INSERT INTO memberships (member_id, type, start_date, end_date, price, status) VALUES
      (1, 'Premium', '2025-01-15', '2026-01-15', 99.99, 'active'),
      (2, 'Standard', '2025-02-10', '2026-02-10', 59.99, 'active'),
      (3, 'Standard', '2024-11-05', '2025-02-05', 59.99, 'expired'),
      (4, 'Premium', '2025-03-01', '2026-03-01', 99.99, 'active');

      INSERT INTO payments (member_id, amount, status, date) VALUES
      (1, 99.99, 'paid', '2025-01-15'),
      (2, 59.99, 'paid', '2025-02-10'),
      (4, 99.99, 'paid', '2025-03-01'),
      (5, 59.99, 'pending', '2025-03-05');

      INSERT INTO activities (member_id, type, timestamp) VALUES
      (1, 'joined', '2025-01-15 10:00:00'),
      (1, 'payment', '2025-01-15 10:05:00'),
      (3, 'expired', '2025-02-05 00:00:00'),
      (4, 'joined', '2025-03-01 14:30:00'),
      (5, 'joined', '2025-03-05 09:15:00');
    `);
  }

  return db;
};
