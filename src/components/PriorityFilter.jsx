const FILTERS = ['ALL', 'HIGH', 'MEDIUM', 'LOW'];

const COLOR_MAP = {
  ALL: '#404E3B',
  HIGH: '#7B9669',
  MEDIUM: '#BAC8B1',
  LOW: '#6C8480',
};

export default function PriorityFilter({ active = 'ALL', onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        padding: '0 4px',
        flexWrap: 'wrap',
      }}
    >
      {FILTERS.map((filter) => {
        const isActive = active === filter;
        const color = COLOR_MAP[filter];
        return (
          <button
            key={filter}
            onClick={() => onChange(filter)}
            style={{
              background: isActive ? color : 'transparent',
              color: isActive ? '#fff' : color,
              border: `2px solid ${color}`,
              borderRadius: '999px',
              padding: '4px 16px',
              fontFamily: 'Poppins, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'background 0.15s, color 0.15s',
            }}
          >
            {filter.charAt(0) + filter.slice(1).toLowerCase()}
          </button>
        );
      })}
    </div>
  );
}
