import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import MotivationalQuote from '../components/MotivationalQuote';
import { isValidEmail } from '../utils/validators';
import { forgotPassword } from '../services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await forgotPassword({ email });
      setSuccess(true);
    } catch {
      // Per requirement 3.5, show success regardless
      setSuccess(true);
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
          Reset your password
        </p>

        {success ? (
          <div className="text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <p style={{ color: '#7B9669', fontSize: '14px', marginBottom: '16px' }}>
              If an account with that email exists, a reset link has been sent.
            </p>
            <Link
              to="/login"
              style={{ color: '#7B9669', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputField
              label="Email"
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {error && (
              <p className="text-xs text-red-500" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {error}
              </p>
            )}

            <PrimaryButton type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </PrimaryButton>

            <div className="text-center mt-2">
              <Link
                to="/login"
                style={{ fontFamily: 'Poppins, sans-serif', fontSize: '13px', color: '#6C8480', textDecoration: 'none' }}
              >
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </AuthCard>

      <MotivationalQuote />
    </div>
  );
}
