import Database from '@tauri-apps/plugin-sql';
import { DashboardStats, Member, Reminder } from '../types';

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
      expiry_date DATETIME,
      joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

    await connection.execute(`
    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      expiry_date_after DATETIME NOT NULL,
      FOREIGN KEY (member_id) REFERENCES members(id)
    );
  `);
  } catch (e) {
    console.error('Failed to initialize database', e);
  }
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const connection = await getDb();
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const expiringToday = await connection.select<any[]>(
    'SELECT COUNT(*) as count FROM members WHERE date(expiry_date) = ?',
    [today]
  );
  const expiringThisWeek = await connection.select<any[]>(
    'SELECT COUNT(*) as count FROM members WHERE date(expiry_date) > ? AND date(expiry_date) <= ?',
    [today, nextWeek]
  );
  const expired = await connection.select<any[]>(
    'SELECT COUNT(*) as count FROM members WHERE date(expiry_date) < ?',
    [today]
  );
  const renewed = await connection.select<any[]>(
    "SELECT COUNT(DISTINCT member_id) as count FROM payments WHERE date(payment_date) >= date('now', '-30 days')"
  );

  return {
    expiringToday: expiringToday[0]?.count || 0,
    expiringThisWeek: expiringThisWeek[0]?.count || 0,
    expired: expired[0]?.count || 0,
    renewed: renewed[0]?.count || 0,
  };
};

export const getMembersWithReminders = async (): Promise<Reminder[]> => {
  const connection = await getDb();
  return connection.select<Reminder[]>(`
    SELECT
      id as member_id,
      name as member_name,
      expiry_date,
      CAST(JULIANDAY(date(expiry_date)) - JULIANDAY(date('now')) AS INTEGER) as days_remaining
    FROM members
    WHERE CAST(JULIANDAY(date(expiry_date)) - JULIANDAY(date('now')) AS INTEGER) IN (0, 3, 7)
    ORDER BY days_remaining ASC
  `);
};

export const getAllMembers = async (): Promise<Member[]> => {
  const connection = await getDb();
  return connection.select<Member[]>('SELECT * FROM members ORDER BY name ASC');
};

export const renewMembership = async (memberId: number): Promise<void> => {
  const connection = await getDb();
  const members = await connection.select<Member[]>(
    'SELECT * FROM members WHERE id = ?',
    [memberId]
  );

  if (members.length === 0) throw new Error('Member not found');

  const member = members[0];
  let currentExpiry = member.expiry_date ? new Date(member.expiry_date) : new Date();
  if (currentExpiry < new Date()) {
    currentExpiry = new Date();
  }

  // Extend by 1 month (30 days for simplicity in this logic)
  const newExpiry = new Date(currentExpiry);
  newExpiry.setDate(newExpiry.getDate() + 30);
  const newExpiryStr = newExpiry.toISOString();

  await connection.execute(
    'UPDATE members SET expiry_date = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [newExpiryStr, 'active', memberId]
  );

  await connection.execute(
    'INSERT INTO payments (member_id, amount, expiry_date_after) VALUES (?, ?, ?)',
    [memberId, 100.0, newExpiryStr] // Using a default amount of 100
  );
};

export const addMember = async (member: Omit<Member, 'id' | 'joined_at' | 'updated_at' | 'status'>): Promise<void> => {
  const connection = await getDb();
  await connection.execute(
    'INSERT INTO members (name, email, phone, address, membership_type, expiry_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [member.name, member.email, member.phone, member.address, member.membership_type, member.expiry_date, 'active']
  );
};

export const updateMemberStatuses = async (): Promise<void> => {
  const connection = await getDb();
  const today = new Date().toISOString().split('T')[0];
  await connection.execute(
    "UPDATE members SET status = 'expired' WHERE date(expiry_date) < ? AND status = 'active'",
    [today]
  );
};
