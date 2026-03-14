import { getDb } from "./db";

export interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  address: string | null;
  tags: string[];
  notes: string;
  archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface CustomerInput {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  tags?: string[];
  notes?: string;
}

function parseCustomer(row: Record<string, unknown>): Customer {
  return {
    ...row,
    tags: row.tags ? JSON.parse(row.tags as string) : [],
    archived: row.archived === 1,
  } as Customer;
}

export function listCustomers(query?: string): Customer[] {
  const db = getDb();

  if (query && query.trim()) {
    const term = query.trim().replace(/[^a-zA-Z0-9 ]/g, " ") + "*";
    const rows = db
      .prepare(
        `SELECT c.* FROM customers c
         JOIN customers_fts ON customers_fts.rowid = c.id
         WHERE customers_fts MATCH ? AND c.archived = 0
         ORDER BY rank`
      )
      .all(term) as Record<string, unknown>[];
    return rows.map(parseCustomer);
  }

  const rows = db
    .prepare(
      `SELECT * FROM customers WHERE archived = 0 ORDER BY last_name, first_name`
    )
    .all() as Record<string, unknown>[];
  return rows.map(parseCustomer);
}

export function getCustomer(id: number): Customer | null {
  const db = getDb();
  const row = db
    .prepare(`SELECT * FROM customers WHERE id = ?`)
    .get(id) as Record<string, unknown> | undefined;
  return row ? parseCustomer(row) : null;
}

export function createCustomer(input: CustomerInput): Customer {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO customers (first_name, last_name, email, phone, company, address, tags, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.first_name,
      input.last_name,
      input.email ?? null,
      input.phone ?? null,
      input.company ?? null,
      input.address ?? null,
      JSON.stringify(input.tags ?? []),
      input.notes ?? ""
    );
  return getCustomer(result.lastInsertRowid as number)!;
}

export function updateCustomer(
  id: number,
  input: Partial<CustomerInput>
): Customer | null {
  const db = getDb();
  const existing = getCustomer(id);
  if (!existing) return null;

  const merged = {
    first_name: input.first_name ?? existing.first_name,
    last_name: input.last_name ?? existing.last_name,
    email: input.email !== undefined ? input.email : existing.email,
    phone: input.phone !== undefined ? input.phone : existing.phone,
    company: input.company !== undefined ? input.company : existing.company,
    address: input.address !== undefined ? input.address : existing.address,
    tags: input.tags ?? existing.tags,
    notes: input.notes !== undefined ? input.notes : existing.notes,
  };

  db.prepare(
    `UPDATE customers
     SET first_name=?, last_name=?, email=?, phone=?, company=?, address=?, tags=?, notes=?, updated_at=datetime('now')
     WHERE id=?`
  ).run(
    merged.first_name,
    merged.last_name,
    merged.email ?? null,
    merged.phone ?? null,
    merged.company ?? null,
    merged.address ?? null,
    JSON.stringify(merged.tags),
    merged.notes,
    id
  );

  return getCustomer(id);
}

export function archiveCustomer(id: number): void {
  const db = getDb();
  db.prepare(`UPDATE customers SET archived=1, updated_at=datetime('now') WHERE id=?`).run(id);
}
