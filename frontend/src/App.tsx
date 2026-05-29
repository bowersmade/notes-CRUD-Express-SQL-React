import { useState, useEffect } from 'react';
import { Note } from './types/Note';
import { getAllNotes, addNote, updateNote, deleteNote } from './api/notes';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import Modal from './components/Modal';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const data = await getAllNotes();
    setNotes(data);
  }

  async function handleSubmit(noteData: Omit<Note, 'id'>, id?: number) {
    if (id !== undefined) {
      await updateNote({ ...noteData, id }); // --> PUT /api/notes/:id
    } else {
      await addNote(noteData); // --> POST /api/notes
    }
    setNoteToEdit(null);
    await fetchNotes();
  }

  async function handleDelete(id: number) {
    await deleteNote(id); // --> DELETE /api/notes/:id
    await fetchNotes();
  }

  function handleEdit(note: Note) {
    setNoteToEdit(note); // opens the modal
  }

  function handleCancel() {
    setNoteToEdit(null); // closes the modal
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Notes</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* Add form — always visible at the top */}
        <NoteForm onSubmit={handleSubmit} onCancel={handleCancel} />

        <NoteList notes={notes} onEdit={handleEdit} onDelete={handleDelete} />
      </main>

      {/* Edit modal — only appears when a note is being edited */}
      <Modal isOpen={!!noteToEdit} onClose={handleCancel}>
        <NoteForm noteToEdit={noteToEdit} onSubmit={handleSubmit} onCancel={handleCancel} />
      </Modal>
    </div>
  );
}

export default App;
