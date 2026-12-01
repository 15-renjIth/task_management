import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { initialTasks } from '../data.js';
import { TaskContext } from './taskContext.js';

export function TaskProvider({ children }) {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState('');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [view, setView] = useState('Board');
  const [period, setPeriod] = useState('This Week');

  const filteredTasks = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return tasks;
    return tasks.filter((task) =>
      `${task.title} ${task.project} ${task.assignee}`.toLowerCase().includes(search),
    );
  }, [tasks, query]);

  const addTask = (form) => {
    const title = form.title.trim();
    if (!title) return;

    const task = {
      id: Date.now(),
      title,
      project: form.project || 'Product',
      priority: form.priority,
      status: 'To Do',
      assignee: 'JD',
      due: form.due || 'Nov 02',
      subtasks: '0/0',
      color: 'purple',
    };

    setTasks((currentTasks) => [...currentTasks, task]);
    setShowTaskModal(false);
    navigate('/tasks');
  };

  const toggleComplete = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'Completed' ? 'To Do' : 'Completed' }
          : task,
      ),
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        setTasks,
        query,
        setQuery,
        view,
        setView,
        period,
        setPeriod,
        showTaskModal,
        setShowTaskModal,
        showInviteModal,
        setShowInviteModal,
        addTask,
        toggleComplete,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
