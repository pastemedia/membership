import { getDb } from './db';

export interface SearchFilters {
  query: string;
  status?: 'active' | 'expired' | 'all';
  plan?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface Member {
  id: number;
  name: string;
  company: string;
  phone: string;
  email: string;
  gst_number: string;
  address: string;
  plan: string;
  status: string;
  expiry_date: string;
  joined_at: string;
}

export const globalSearch = async (filters: SearchFilters): Promise<Member[]> => {
  const db = await getDb();
  const { query, status, plan, dateFrom, dateTo } = filters;

  let sql = `
    SELECT m.*
    FROM members m
  `;

  const conditions: string[] = [];
  const params: any[] = [];

  // Global Search using FTS5 if query is provided
  if (query && query.trim() !== '') {
    sql += ` JOIN members_fts f ON m.id = f.rowid`;
    conditions.push(`members_fts MATCH ?`);
    // Append * for prefix matching
    params.push(`${query.trim()}*`);
  }

  // Advanced Filters
  if (status === 'active') {
    conditions.push(`m.status = 'active' AND (m.expiry_date IS NULL OR m.expiry_date >= date('now'))`);
  } else if (status === 'expired') {
    conditions.push(`(m.status = 'expired' OR (m.expiry_date IS NOT NULL AND m.expiry_date < date('now')))`);
  }

  if (plan && plan !== 'all') {
    conditions.push(`m.plan = ?`);
    params.push(plan);
  }

  if (dateFrom) {
    conditions.push(`m.joined_at >= ?`);
    params.push(dateFrom);
  }

  if (dateTo) {
    conditions.push(`m.joined_at <= ?`);
    params.push(dateTo);
  }

  if (conditions.length > 0) {
    sql += ` WHERE ` + conditions.join(' AND ');
  }

  // Order by relevance if search query exists, otherwise by join date
  if (query && query.trim() !== '') {
    sql += ` ORDER BY rank`;
  } else {
    sql += ` ORDER BY m.joined_at DESC`;
  }

  try {
    const results = await db.select<Member[]>(sql, params);
    return results;
  } catch (e) {
    console.error('Search failed', e);
    return [];
  }
};

export const getAllPlans = async (): Promise<string[]> => {
  const db = await getDb();
  try {
    const results = await db.select<{ plan: string }[]>(`SELECT DISTINCT plan FROM members WHERE plan IS NOT NULL AND plan != ''`);
    return results.map(r => r.plan);
  } catch (e) {
    console.error('Failed to fetch plans', e);
    return [];
  }
};
