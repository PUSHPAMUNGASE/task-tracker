import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client.js';

const INITIAL_STATE = {
  data: null,
  stats: null,
  loading: true,
  error: '',
};


function buildQuery(filters) {
  const filledFilters = Object.entries(filters).filter(
    ([, value]) => value !== ''
  );
  return new URLSearchParams(filledFilters).toString();
}

export function useTasks(filters) {
  const [state, setState] = useState(INITIAL_STATE);
  const [version, setVersion] = useState(0);

  
  const reload = useCallback(() => {
    setVersion((current) => current + 1);
  }, []);

  useEffect(() => {
    
    const controller = new AbortController();
    const { signal } = controller;

    async function loadTasks() {
      
      setState((previous) => ({ ...previous, loading: true, error: '' }));

      try {
        const query = buildQuery(filters);

        // Fetch the tasks and the stats at the same time
        const [data, stats] = await Promise.all([
          api(`/tasks?${query}`, { signal }),
          api('/tasks/stats', { signal }),
        ]);

        if (signal.aborted) return;
        setState({ data, stats, loading: false, error: '' });
      } catch (err) {
        if (signal.aborted) return;
        setState((previous) => ({
          ...previous,
          loading: false,
          error: err.message,
        }));
      }
    }

    loadTasks();

    // Cancel the request if the filters change or the component closes
    return () => controller.abort();
  }, [filters, version]);

  return { ...state, reload };
}