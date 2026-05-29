import { db } from '../../db/database';

export function addNote(title: string, content: string) {
  const result = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)').run(title, content);
  return result;
}
