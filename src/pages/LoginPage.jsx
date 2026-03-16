import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import MotivationalQuote from '../components/MotivationalQuote';
import { validateLoginForm } from '../utils/validators';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validation = validateLoginForm({ username, password });
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    try {
      const { token, user } = await loginService({ username, password });
      login(token, user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: '#E6E6E6' }}
    >
      <h1
        className="mb-6 text-center"
        style={{ fontFamily: 'Russo One, sans-serif', color: '#404E3B', fontSize: '28px' }}
      >
        Welcome to Uni-Do
      </h1>

      <AuthCard>
        <p
          className="mb-6 text-center"
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300, color: '#6C8480', fontSize: '14px' }}
        >
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputField
            label="Username"
            type="text"
            placeholder="Enter your Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-xs text-red-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {error}
            </p>
          )}

          <PrimaryButton type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </PrimaryButton>
        </form>

        <div className="mt-4 text-center">
          <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '13px', color: '#6C8480' }}>
            Don't have an account?{' '}
            <Link
              to="/register"
              style={{ fontWeight: 700, color: '#7B9669', textDecoration: 'none' }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </AuthCard>

      <div className="mt-4">
        <Link
          to="/forgot-password"
          style={{ fontFamily: 'Poppins, sans-serif', fontSize: '13px', color: '#6C8480', textDecoration: 'none' }}
        >
          Forgot Password?
        </Link>
      </div>

      <MotivationalQuote />
    </div>
  );
}
