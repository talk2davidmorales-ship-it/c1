import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "crm.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");

  _db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      company TEXT,
      address TEXT,
      tags TEXT DEFAULT '[]',
      notes TEXT DEFAULT '',
      archived INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS customers_fts USING fts5(
      first_name, last_name, email, phone, company, tags, notes,
      content=customers,
      content_rowid=id
    );

    CREATE TRIGGER IF NOT EXISTS customers_ai AFTER INSERT ON customers BEGIN
      INSERT INTO customers_fts(rowid, first_name, last_name, email, phone, company, tags, notes)
      VALUES (new.id, new.first_name, new.last_name, COALESCE(new.email,''), COALESCE(new.phone,''), COALESCE(new.company,''), COALESCE(new.tags,''), COALESCE(new.notes,''));
    END;

    CREATE TRIGGER IF NOT EXISTS customers_ad AFTER DELETE ON customers BEGIN
      INSERT INTO customers_fts(customers_fts, rowid, first_name, last_name, email, phone, company, tags, notes)
      VALUES ('delete', old.id, old.first_name, old.last_name, COALESCE(old.email,''), COALESCE(old.phone,''), COALESCE(old.company,''), COALESCE(old.tags,''), COALESCE(old.notes,''));
    END;

    CREATE TRIGGER IF NOT EXISTS customers_au AFTER UPDATE ON customers BEGIN
      INSERT INTO customers_fts(customers_fts, rowid, first_name, last_name, email, phone, company, tags, notes)
      VALUES ('delete', old.id, old.first_name, old.last_name, COALESCE(old.email,''), COALESCE(old.phone,''), COALESCE(old.company,''), COALESCE(old.tags,''), COALESCE(old.notes,''));
      INSERT INTO customers_fts(rowid, first_name, last_name, email, phone, company, tags, notes)
      VALUES (new.id, new.first_name, new.last_name, COALESCE(new.email,''), COALESCE(new.phone,''), COALESCE(new.company,''), COALESCE(new.tags,''), COALESCE(new.notes,''));
    END;
  `);

  return _db;
}
