import api from './api';

/**
 * GET /tasks
 * Returns array of tasks for the authenticated user
 */
export async function getTasks() {
  const { data } = await api.get('/tasks');
  return data;
}

/**
 * POST /tasks
 * Returns the created task
 */
export async function createTask({ description, priority = 'MEDIUM' }) {
  const { data } = await api.post('/tasks', { description, priority });
  return data;
}

/**
 * PUT /tasks/:id
 * Returns the updated task
 */
export async function updateTask(id, updates) {
  const { data } = await api.put(`/tasks/${id}`, updates);
  return data;
}

/**
 * DELETE /tasks/:id
 * Returns nothing (204)
 */
export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}
