import express from 'express';
import { GetAllNotesRouter } from './routes/notes/get';
import { AddNoteRouter } from './routes/notes/post';
import { DeleteNoteRouter } from './routes/notes/delete';
import { UpdateNoteRouter } from './routes/notes/update';

import 'dotenv/config';

const app = express();

const PORT = process.env.PORT ?? 3001;

// Middleware to parse JSON request bodies
app.use(express.json());

app.use(GetAllNotesRouter, AddNoteRouter, DeleteNoteRouter, UpdateNoteRouter);

app.listen(PORT, () => {
  console.info(`Server running on http://localhost:${PORT}`);
});
