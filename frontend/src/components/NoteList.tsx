import { Note } from '../types/Note';
import NoteItem from './NoteItem';

interface Props {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

// Renders the full list of notes
function NoteList({ notes, onEdit, onDelete }: Props) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-sm">No notes yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;
