import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useTasks } from '../hooks/useTasks.js';
import Summary from '../components/Summary.jsx';
import TaskList from '../components/TaskList.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { PRIORITY, toOptions } from '../components/options.jsx';

const INITIAL_FILTERS = {
  search: '',
  status: '',
  priority: '',
  order: 'asc',
  page: 1,
};

// Previous and Next buttons
function Pager({ currentPage, shownPage, totalPages, loading, onPageChange }) {
  return (
    <div className="pager">
      <button
        disabled={loading || currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      <span>Page {shownPage} of {totalPages}</span>

      <button
        disabled={loading || currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default function TasksPage() {
  const { user, logout } = useAuth();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [searchText, setSearchText] = useState('');
  const [editingTask, setEditingTask] = useState(null); // null means the form is closed
  const [actionError, setActionError] = useState('');
  const { data, stats, loading, error, reload } = useTasks(filters);

  const errorMessage = error || actionError;

  // Any filter change returns to page 1, unless a page is given
  function updateFilters(changes) {
    setFilters((previous) => ({ ...previous, page: 1, ...changes }));
  }

  function changePage(page) {
    updateFilters({ page });
  }

  // Wait until typing stops (300 ms) before searching
  useEffect(() => {
    const trimmedText = searchText.trim();
    if (trimmedText === filters.search) return;

    const timer = setTimeout(() => {
      updateFilters({ search: trimmedText });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText, filters.search]);

  async function handleDelete(task) {
    const confirmed = window.confirm(`Delete “${task.title}”?`);
    if (!confirmed) return;

    setActionError('');

    try {
      await api(`/tasks/${task._id}`, { method: 'DELETE' });

      // If the last task on this page was deleted, go back one page
      const wasLastOnPage = data.items.length === 1 && filters.page > 1;

      if (wasLastOnPage) {
        changePage(filters.page - 1);
      } else {
        reload();
      }
    } catch (err) {
      setActionError(err.message);
    }
  }

  function handleRetry() {
    setActionError('');
    reload();
  }

  function handleSaved() {
    setEditingTask(null);
    reload();
  }

  return (
    <main>
      <header>
        <h1>{user.name}’s tasks</h1>
        <button onClick={logout}>Log out</button>
      </header>

      <Summary
        stats={stats}
        active={filters.status}
        onSelect={(status) => updateFilters({ status })}
      />

      <div className="filters">
        <input
          type="search"
          aria-label="Search by title"
          placeholder="Search by title"
          maxLength={120}
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          aria-label="Priority"
          value={filters.priority}
          onChange={(event) => updateFilters({ priority: event.target.value })}
        >
          <option value="">Any priority</option>
          {toOptions(PRIORITY)}
        </select>

        <select
          aria-label="Sort"
          value={filters.order}
          onChange={(event) => updateFilters({ order: event.target.value })}
        >
          <option value="asc">Due soonest</option>
          <option value="desc">Due latest</option>
        </select>

        <button className="primary" onClick={() => setEditingTask({})}>
          Add task
        </button>
      </div>

      {errorMessage && (
        <p role="alert" className="error">
          {errorMessage}{' '}
          <button onClick={handleRetry}>Try again</button>
        </p>
      )}

      {loading && <p role="status">Loading tasks…</p>}

      {data && !error && (
        <>
          <TaskList
            tasks={data.items}
            onEdit={setEditingTask}
            onDelete={handleDelete}
          />

          {!loading && data.total === 0 && (
            <p>No tasks match. Change the filters or add a task.</p>
          )}

          {data.totalPages > 1 && (
            <Pager
              currentPage={filters.page}
              shownPage={data.page}
              totalPages={data.totalPages}
              loading={loading}
              onPageChange={changePage}
            />
          )}
        </>
      )}

      {editingTask && (
        <TaskForm
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSaved={handleSaved}
        />
      )}
    </main>
  );
}