import { Router } from 'express';
import { getAllNotes } from '../../repositories/notes/get';

const router = Router();

router.get('/api/notes', async (req, res) => {
  try {
    const notes = getAllNotes();
    console.log(notes);
    res.status(200).json({ notes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to retrieve notes' });
  }
});

export { router as GetAllNotesRouter };
