import { db } from '../../db/database';

export function getAllNotes() {
  const result = db.prepare('SELECT * FROM notes').all();
  return result;
}
