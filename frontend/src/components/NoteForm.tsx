import { useState, useEffect } from 'react';
import { Note } from '../types/Note';

interface Props {
  noteToEdit?: Note | null;
  onSubmit: (note: Omit<Note, 'id'>, id?: number) => void;
  onCancel: () => void;
}

// A form used for both adding and editing notes
function NoteForm({ noteToEdit, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // When noteToEdit changes, populate the form fields
  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [noteToEdit]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({ title, content }, noteToEdit?.id);
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {noteToEdit ? 'Edit Note' : 'New Note'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note here..."
            rows={4}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
          />
        </div>
        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            className="px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
          >
            {noteToEdit ? 'Update' : 'Add Note'}
          </button>
          {noteToEdit && (
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default NoteForm;
