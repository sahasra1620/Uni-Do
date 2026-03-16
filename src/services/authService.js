import api from './api';

/**
 * POST /auth/login
 * Returns { token, user }
 */
export async function login({ username, password }) {
  const { data } = await api.post('/auth/login', { username, password });
  return data;
}

/**
 * POST /auth/register
 * Returns { token, user }
 */
export async function register({ username, email, password }) {
  const { data } = await api.post('/auth/register', { username, email, password });
  return data;
}

/**
 * POST /auth/forgot-password
 * Returns success message regardless of email existence
 */
export async function forgotPassword({ email }) {
  const { data } = await api.post('/auth/forgot-password', { email });
  return data;
}
