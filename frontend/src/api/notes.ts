import axios from 'axios';
import { Note } from '../types/Note';

const BASE_URL = '/api/notes';

// GET /api/notes
// Fetches every note from the backend
export async function getAllNotes(): Promise<Note[]> {
  try {
    const res = await axios.get<{ notes: Note[] }>(BASE_URL);
    return res.data.notes;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? 'Failed to fetch notes');
    }
    throw new Error('An unexpected error occurred');
  }
}

// POST /api/notes
// Sends a new note to the backend to be saved
export async function addNote(note: Omit<Note, 'id'>): Promise<void> {
  try {
    await axios.post<{ notes: Note[] }>(BASE_URL, note);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? 'Failed to add note');
    }
    throw new Error('An unexpected error occurred');
  }
}

// PUT /api/notes/:id
// Sends an updated note to the backend
export async function updateNote(note: Note): Promise<void> {
  try {
    await axios.put<{ notes: Note[] }>(`${BASE_URL}/${note.id}`, note);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? 'Failed to update note');
    }
    throw new Error('An unexpected error occurred');
  }
}

// DELETE /api/notes/:id
// Tells the backend to delete a note by its ID
export async function deleteNote(id: number): Promise<void> {
  try {
    await axios.delete(`${BASE_URL}/${id}`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? 'Failed to delete note');
    }
    throw new Error('An unexpected error occurred');
  }
}
