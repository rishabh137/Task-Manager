import React, { createContext, useContext, useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const TaskContext = createContext();
export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage('tasks', []);

  const addTask = useCallback((text) => {
    setTasks((prev) => [{ id: Date.now().toString(), text, completed: false }, ...prev]);
  }, [setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, [setTasks]);

  const reorder = useCallback((src, dest) => {
    setTasks((prev) => {
      const arr = [...prev];
      const [moved] = arr.splice(src, 1);
      arr.splice(dest, 0, moved);
      return arr;
    });
  }, [setTasks]);

  const value = useMemo(() => ({ tasks, addTask, toggleTask, deleteTask, reorder }), [tasks]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
