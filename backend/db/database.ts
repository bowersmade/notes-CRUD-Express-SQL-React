import Database from 'better-sqlite3';
import path from 'path';

export const db = new Database(path.join(__dirname, 'notes.db'));

db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL
  )
    `);
