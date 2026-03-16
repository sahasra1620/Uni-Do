import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        background: darkMode ? '#1a2318' : '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
      }}
    >
      <span
        style={{
          fontFamily: 'Russo One, sans-serif',
          color: '#404E3B',
          fontSize: '22px',
          letterSpacing: '0.02em',
        }}
      >
        Uni-Do
      </span>

      <button
        onClick={toggleDarkMode}
        aria-label="Toggle dark mode"
        style={{
          background: 'none',
          border: '2px solid #7B9669',
          borderRadius: '20px',
          cursor: 'pointer',
          padding: '4px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: '#7B9669',
          fontFamily: 'Poppins, sans-serif',
          fontSize: '13px',
          fontWeight: 500,
          transition: 'background 0.2s',
        }}
      >
        {darkMode ? '☀️' : '🌙'}
        <span>{darkMode ? 'Light' : 'Dark'}</span>
      </button>
    </nav>
  );
}
