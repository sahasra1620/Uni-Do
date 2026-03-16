import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import MotivationalQuote from '../components/MotivationalQuote';
import { validateRegisterForm } from '../utils/validators';
import { register as registerService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validation = validateRegisterForm({ username, email, password, confirmPassword });
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setLoading(true);
    try {
      const { token, user } = await registerService({ username, email, password });
      login(token, user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
          Create your account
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
            label="Email"
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <InputField
            label="Confirm Password"
            type="password"
            placeholder="Confirm your Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && (
            <p className="text-xs text-red-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {error}
            </p>
          )}

          <PrimaryButton type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </PrimaryButton>
        </form>

        <div className="mt-4 text-center">
          <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: '13px', color: '#6C8480' }}>
            Already have an account?{' '}
            <Link
              to="/login"
              style={{ fontWeight: 700, color: '#7B9669', textDecoration: 'none' }}
            >
              Login
            </Link>
          </p>
        </div>
      </AuthCard>

      <MotivationalQuote />
    </div>
  );
}
