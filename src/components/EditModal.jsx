import { useState, useEffect } from 'react';

const PRIORITY_COLORS = {
  HIGH: '#7B9669',
  MEDIUM: '#BAC8B1',
  LOW: '#6C8480',
};

export default function EditModal({ task, onSave, onCancel }) {
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setDescription(task.description);
      setPriority(task.priority);
      setError('');
    }
  }, [task]);

  if (!task) return null;

  const handleSave = () => {
    if (!description.trim()) {
      setError('Description cannot be empty.');
      return;
    }
    onSave({ ...task, description: description.trim(), priority });
  };

  return (
    // Backdrop
    <div
      onClick={onCancel}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      {/* Modal panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: '20px',
          padding: '28px 24px',
          width: '100%',
          maxWidth: '360px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: 'Poppins, sans-serif',
            fontSize: '17px',
            fontWeight: 600,
            color: '#404E3B',
          }}
        >
          Edit Task
        </h2>

        {/* Description input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#404E3B',
            }}
          >
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => { setDescription(e.target.value); setError(''); }}
            rows={3}
            style={{
              background: 'rgba(186,200,177,0.5)',
              border: error ? '1px solid #e53e3e' : '1px solid transparent',
              borderRadius: '12px',
              padding: '10px 14px',
              fontSize: '14px',
              fontFamily: 'Poppins, sans-serif',
              outline: 'none',
              resize: 'vertical',
            }}
          />
          {error && (
            <span style={{ color: '#e53e3e', fontSize: '12px', fontFamily: 'Poppins, sans-serif' }}>
              {error}
            </span>
          )}
        </div>

        {/* Priority select */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#404E3B',
            }}
          >
            Priority
          </label>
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
            }}
          >
            <option value="HIGH" style={{ background: '#7B9669' }}>High</option>
            <option value="MEDIUM" style={{ background: '#BAC8B1' }}>Medium</option>
            <option value="LOW" style={{ background: '#6C8480' }}>Low</option>
          </select>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1,
              background: 'transparent',
              border: '2px solid #BAC8B1',
              borderRadius: '12px',
              padding: '10px 0',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: '#6C8480',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 1,
              background: '#7B9669',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 0',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
