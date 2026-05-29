import { Router, Response, Request } from 'express';
import { deleteNoteValidator } from '../../utils/validators/deleteNoteValidator';
import { deleteNote } from '../../repositories/notes/delete';

const router = Router();

router.delete('/api/notes/:id', deleteNoteValidator, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    deleteNote(id);
    res.status(200).json({ message: 'Note deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete note' });
  }
});

export { router as DeleteNoteRouter };
