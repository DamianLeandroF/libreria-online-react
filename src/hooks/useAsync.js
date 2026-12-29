import { useCallback, useEffect, useState } from 'react';

export function useAsync(load) {
  const [state, setState] = useState({ status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setState({ status: 'loading', data: null });
    load()
      .then(data => isCurrent && setState({ status: 'success', data }))
      .catch(() => isCurrent && setState({ status: 'error', data: null }));
    return () => {
      isCurrent = false;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt(current => current + 1), []);
  return { ...state, retry };
}
