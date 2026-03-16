import PriorityBadge from './PriorityBadge';

// Simple SVG icons inline to avoid extra dependencies
function PencilIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const { id, description, priority, completed } = task;

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(id, !completed)}
        aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '6px',
          border: '2px solid #7B9669',
          background: completed ? '#7B9669' : 'transparent',
          cursor: 'pointer',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.15s',
          padding: 0,
        }}
      >
        {completed && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Description + badge */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            color: completed ? '#aaa' : '#333',
            textDecoration: completed ? 'line-through' : 'none',
            opacity: completed ? 0.6 : 1,
            transition: 'color 0.2s, opacity 0.2s',
            wordBreak: 'break-word',
          }}
        >
          {description}
        </p>
        <div style={{ marginTop: '4px' }}>
          <PriorityBadge priority={priority} />
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
        <button
          onClick={() => onEdit(task)}
          aria-label="Edit task"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#7B9669',
            padding: '4px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <PencilIcon />
        </button>
        <button
          onClick={() => onDelete(id)}
          aria-label="Delete task"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#e53e3e',
            padding: '4px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}
