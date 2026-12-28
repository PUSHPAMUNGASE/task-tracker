import { useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';
import { STATUS, PRIORITY, toOptions } from './options.jsx';

export default function TaskForm({ task, onClose, onSaved }) {
  const dialogRef = useRef(null);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // An existing task has an _id, a new task does not
  const isEditing = Boolean(task._id);

  // Open the popup when the form first appears
  useEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    setError('');

    const url = isEditing ? `/tasks/${task._id}` : '/tasks';
    const method = isEditing ? 'PATCH' : 'POST';
    const formValues = Object.fromEntries(new FormData(event.target));

    try {
      await api(url, { method, body: formValues });
      onSaved();
    } catch (err) {
      setError(err.message);
      setIsSaving(false);
    }
  }

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <h2>{isEditing ? 'Edit task' : 'New task'}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            required
            maxLength={120}
            defaultValue={task.title}
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            rows={3}
            maxLength={2000}
            defaultValue={task.description}
          />
        </label>

        <label>
          Status
          <select name="status" defaultValue={task.status ?? 'todo'}>
            {toOptions(STATUS)}
          </select>
        </label>

        <label>
          Priority
          <select name="priority" defaultValue={task.priority ?? 'medium'}>
            {toOptions(PRIORITY)}
          </select>
        </label>

        <label>
          Due date
          <input
            name="dueDate"
            type="date"
            required
            defaultValue={task.dueDate?.slice(0, 10)}
          />
        </label>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <button className="primary" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save task'}
        </button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </dialog>
  );
}