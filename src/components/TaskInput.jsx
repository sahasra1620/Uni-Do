import { useState } from 'react';

const PRIORITY_COLORS = {
  HIGH: '#7B9669',
  MEDIUM: '#BAC8B1',
  LOW: '#6C8480',
};

export default function TaskInput({ onAdd }) {
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!description.trim()) {
      setError('Task description cannot be empty.');
      return;
    }
    setError('');
    onAdd({ description: description.trim(), priority });
    setDescription('');
    setPriority('MEDIUM');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={description}
        onChange={(e) => { setDescription(e.target.value); setError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        style={{
          background: 'rgba(186,200,177,0.35)',
          border: error ? '1px solid #e53e3e' : '1px solid rgba(123,150,105,0.3)',
          borderRadius: '12px',
          padding: '11px 14px',
          fontSize: '14px',
          fontFamily: 'Poppins, sans-serif',
          outline: 'none',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
      {error && (
        <span style={{ color: '#e53e3e', fontSize: '12px', fontFamily: 'Poppins, sans-serif' }}>
          {error}
        </span>
      )}
      <div style={{ display: 'flex', gap: '8px' }}>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            background: PRIORITY_COLORS[priority],
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 12px',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            outline: 'none',
            flex: '0 0 auto',
          }}
        >
          <option value="HIGH" style={{ background: '#7B9669' }}>High</option>
          <option value="MEDIUM" style={{ background: '#BAC8B1' }}>Medium</option>
          <option value="LOW" style={{ background: '#6C8480' }}>Low</option>
        </select>
        <button
          onClick={handleAdd}
          style={{
            flex: 1,
            background: '#7B9669',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 0',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
        >
          Add Task
        </button>
      </div>
    </div>
  );
}
