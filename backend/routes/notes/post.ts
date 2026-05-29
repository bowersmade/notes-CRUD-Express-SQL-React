import { Router, Request, Response } from 'express';
import { db } from '../../db/database';
import { addNoteValidator } from '../../utils/validators/addNoteValidator';

const router = Router();

router.post('/api/notes', addNoteValidator, async (req: Request, res: Response) => {
  const { title, content } = req.body;
  try {
    db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)').run(title, content);
    res.status(201).json({ message: 'Note created' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to retrieve notes' });
  }
});

export { router as AddNoteRouter };
