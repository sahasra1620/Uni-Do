function PriorityBadge({ priority }) {
  const colors = { HIGH: '#7B9669', MEDIUM: '#BAC8B1', LOW: '#6C8480' };
  const color = colors[priority] || colors.MEDIUM;
  const label = priority ? priority.charAt(0) + priority.slice(1).toLowerCase() : 'Medium';
  return (
    <span style={{ background: color, color: '#fff', borderRadius: '999px', padding: '2px 12px', fontSize: '11px', fontFamily: 'Poppins, sans-serif', fontWeight: 500, display: 'inline-block' }}>
      {label}
    </span>
  );
}
export default PriorityBadge;
