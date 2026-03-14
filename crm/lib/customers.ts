import getDb from './db';

export interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  address: string | null;
  tags: string[];
  notes: string | null;
  archived: number;
  created_at: string;
  updated_at: string;
}

export interface CustomerRow extends Omit<Customer, 'tags'> {
  tags: string;
}

function parseCustomer(row: CustomerRow): Customer {
  return {
    ...row,
    tags: JSON.parse(row.tags || '[]'),
  };
}

export function listCustomers(opts: {
  search?: string;
  tag?: string;
  archived?: boolean;
} = {}): Customer[] {
  const db = getDb();
  const { search, tag, archived = false } = opts;

  if (search && search.trim()) {
    const query = search.trim().replace(/[^a-zA-Z0-9\s@._-]/g, '') + '*';
    const rows = db.prepare(`
      SELECT c.* FROM customers c
      JOIN customers_fts ON customers_fts.rowid = c.id
      WHERE customers_fts MATCH ?
        AND c.archived = ?
      ORDER BY rank
    `).all(query, archived ? 1 : 0) as CustomerRow[];
    let results = rows.map(parseCustomer);
    if (tag) {
      results = results.filter(c => c.tags.includes(tag));
    }
    return results;
  }

  let sql = `SELECT * FROM customers WHERE archived = ? ORDER BY first_name, last_name`;
  let rows = db.prepare(sql).all(archived ? 1 : 0) as CustomerRow[];
  let results = rows.map(parseCustomer);

  if (tag) {
    results = results.filter(c => c.tags.includes(tag));
  }

  return results;
}

export function getCustomer(id: number): Customer | null {
  const db = getDb();
  const row = db.prepare(`SELECT * FROM customers WHERE id = ?`).get(id) as CustomerRow | undefined;
  return row ? parseCustomer(row) : null;
}

export function createCustomer(data: {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  tags?: string[];
  notes?: string;
}): Customer {
  const db = getDb();
  const result = db.prepare(`
    INSERT INTO customers (first_name, last_name, email, phone, company, address, tags, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    data.first_name,
    data.last_name,
    data.email || null,
    data.phone || null,
    data.company || null,
    data.address || null,
    JSON.stringify(data.tags || []),
    data.notes || null,
  );
  return getCustomer(result.lastInsertRowid as number)!;
}

export function updateCustomer(id: number, data: {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  tags?: string[];
  notes?: string;
}): Customer | null {
  const db = getDb();
  const existing = getCustomer(id);
  if (!existing) return null;

  const updated = { ...existing, ...data };
  db.prepare(`
    UPDATE customers SET
      first_name = ?, last_name = ?, email = ?, phone = ?,
      company = ?, address = ?, tags = ?, notes = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    updated.first_name,
    updated.last_name,
    updated.email || null,
    updated.phone || null,
    updated.company || null,
    updated.address || null,
    JSON.stringify(updated.tags || []),
    updated.notes || null,
    id,
  );
  return getCustomer(id);
}

export function archiveCustomer(id: number): void {
  const db = getDb();
  db.prepare(`UPDATE customers SET archived = 1, updated_at = datetime('now') WHERE id = ?`).run(id);
}

export function unarchiveCustomer(id: number): void {
  const db = getDb();
  db.prepare(`UPDATE customers SET archived = 0, updated_at = datetime('now') WHERE id = ?`).run(id);
}

export function getAllTags(): string[] {
  const db = getDb();
  const rows = db.prepare(`SELECT tags FROM customers WHERE archived = 0`).all() as { tags: string }[];
  const tagSet = new Set<string>();
  for (const row of rows) {
    const tags: string[] = JSON.parse(row.tags || '[]');
    tags.forEach(t => tagSet.add(t));
  }
  return Array.from(tagSet).sort();
}
