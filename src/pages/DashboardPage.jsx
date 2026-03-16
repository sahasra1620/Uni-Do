import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PriorityFilter from '../components/PriorityFilter';
import TaskInput from '../components/TaskInput';
import TaskCard from '../components/TaskCard';
import EditModal from '../components/EditModal';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';

export default function DashboardPage() {
  const { token, logout } = useAuth();
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Redirect if not authenticated (req 5.4)
  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  // Fetch tasks on mount (req 7.6)
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      if (err?.response?.status === 401) {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load tasks.');
      }
    } finally {
      setLoading(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    if (token) fetchTasks();
  }, [token, fetchTasks]);

  // Add task (req 6.4, 6.5)
  const handleAdd = async ({ description, priority }) => {
    try {
      const newTask = await createTask({ description, priority });
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  // Toggle completion (req 8.1, 8.2)
  const handleToggle = async (id, completed) => {
    const original = tasks.find((t) => t.id === id);
    // Optimistic update
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)));
    try {
      const updated = await updateTask(id, { completed });
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      // Revert on error (req 8.3)
      setTasks((prev) => prev.map((t) => (t.id === id ? original : t)));
      setError('Failed to update task.');
    }
  };

  // Edit task (req 9.2, 9.3)
  const handleSaveEdit = async (updatedTask) => {
    try {
      const saved = await updateTask(updatedTask.id, {
        description: updatedTask.description,
        priority: updatedTask.priority,
      });
      setTasks((prev) => prev.map((t) => (t.id === saved.id ? saved : t)));
      setEditingTask(null);
    } catch (err) {
      setError('Failed to update task.');
    }
  };

  // Delete task (req 10.1)
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  // Filter tasks by priority (req 11.2, 11.3)
  const filteredTasks = filter === 'ALL'
    ? tasks
    : tasks.filter((t) => t.priority === filter);

  const activeTasks = filteredTasks.filter((t) => !t.completed);
  const completedTasks = filteredTasks.filter((t) => t.completed);

  const bg = darkMode ? '#111a0f' : '#E6E6E6';
  const sectionColor = darkMode ? '#e0e0e0' : '#404E3B';

  return (
    <div style={{ minHeight: '100vh', background: bg, transition: 'background 0.2s' }}>
      <Navbar />

      <div
        style={{
          maxWidth: '480px',
          margin: '0 auto',
          padding: '20px 16px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {/* Error banner */}
        {error && (
          <div
            style={{
              background: '#fee2e2',
              color: '#b91c1c',
              borderRadius: '10px',
              padding: '10px 14px',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '13px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {error}
            <button
              onClick={() => setError('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#b91c1c', fontSize: '16px' }}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {/* Task input (req 6.1–6.3) */}
        <TaskInput onAdd={handleAdd} />

        {/* Priority filter (req 11.1) */}
        <PriorityFilter active={filter} onChange={setFilter} />

        {/* Active tasks section (req 7.7) */}
        <section>
          <h2
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '15px',
              fontWeight: 600,
              color: sectionColor,
              margin: '0 0 10px 2px',
            }}
          >
            Active ({activeTasks.length})
          </h2>
          {loading ? (
            <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '14px', color: '#888', textAlign: 'center' }}>
              Loading tasks...
            </p>
          ) : activeTasks.length === 0 ? (
            <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '14px', color: '#888', textAlign: 'center' }}>
              No active tasks. Add one above!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>

        {/* Completed tasks section (req 7.7) */}
        {completedTasks.length > 0 && (
          <section>
            <h2
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '15px',
                fontWeight: 600,
                color: sectionColor,
                margin: '0 0 10px 2px',
                opacity: 0.7,
              }}
            >
              Completed ({completedTasks.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {completedTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Edit modal (req 9.1, 9.4) */}
      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={handleSaveEdit}
          onCancel={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}
