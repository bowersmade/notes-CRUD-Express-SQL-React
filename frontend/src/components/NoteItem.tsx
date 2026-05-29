import { Note } from '../types/Note';

interface Props {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

// Renders a single note with Edit and Delete buttons
function NoteItem({ note, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col gap-3 hover:shadow-md transition">
      <div>
        <h3 className="text-base font-semibold text-gray-900">{note.title}</h3>
        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{note.content}</p>
      </div>
      <div className="flex gap-2 pt-1">
        <button
          onClick={() => onEdit(note)}
          className="px-4 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note.id)}
          className="px-4 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
