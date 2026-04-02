import { useState, useCallback } from 'react';

const STORAGE_KEY = 'claude-code-progress';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
};

export function useProgress() {
  const [completed, setCompleted] = useState(load);

  const toggle = useCallback((lessonId) => {
    setCompleted(prev => {
      const next = { ...prev, [lessonId]: !prev[lessonId] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isComplete = useCallback((lessonId) => !!completed[lessonId], [completed]);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCompleted({});
  }, []);

  return { completed, toggle, isComplete, reset };
}
