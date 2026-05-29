import { Router, Request, Response } from 'express';
import { db } from '../../db/database';
import { updateNoteValidator } from '../../utils/validators/updateNoteValidator';

const router = Router();

router.put('/api/notes/:id', updateNoteValidator, async (req: Request, res: Response) => {
  const { title, content } = req.body;
  const { id } = req.params;

  try {
    db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ?').run(title, content, id);
    res.status(201).json({ message: 'Note updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update note' });
  }
});

export { router as UpdateNoteRouter };
