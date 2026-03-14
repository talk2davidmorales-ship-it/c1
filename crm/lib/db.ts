import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'data', 'crm.db');

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

let db: Database.Database;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema(db);
  }
  return db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      company TEXT,
      address TEXT,
      tags TEXT DEFAULT '[]',
      notes TEXT,
      archived INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS customers_fts USING fts5(
      first_name, last_name, email, phone, company, notes, tags,
      content='customers',
      content_rowid='id'
    );

    CREATE TRIGGER IF NOT EXISTS customers_ai AFTER INSERT ON customers BEGIN
      INSERT INTO customers_fts(rowid, first_name, last_name, email, phone, company, notes, tags)
      VALUES (new.id, new.first_name, new.last_name, new.email, new.phone, new.company, new.notes, new.tags);
    END;

    CREATE TRIGGER IF NOT EXISTS customers_au AFTER UPDATE ON customers BEGIN
      INSERT INTO customers_fts(customers_fts, rowid, first_name, last_name, email, phone, company, notes, tags)
      VALUES ('delete', old.id, old.first_name, old.last_name, old.email, old.phone, old.company, old.notes, old.tags);
      INSERT INTO customers_fts(rowid, first_name, last_name, email, phone, company, notes, tags)
      VALUES (new.id, new.first_name, new.last_name, new.email, new.phone, new.company, new.notes, new.tags);
    END;

    CREATE TRIGGER IF NOT EXISTS customers_ad AFTER DELETE ON customers BEGIN
      INSERT INTO customers_fts(customers_fts, rowid, first_name, last_name, email, phone, company, notes, tags)
      VALUES ('delete', old.id, old.first_name, old.last_name, old.email, old.phone, old.company, old.notes, old.tags);
    END;
  `);
}

export default getDb;
