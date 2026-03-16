export default function PrimaryButton({ children, onClick, type = 'button', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        background: disabled ? '#a0b899' : '#7B9669',
        borderRadius: '14px',
        color: '#fff',
        fontFamily: 'Poppins, sans-serif',
        fontWeight: 500,
        fontSize: '15px',
        padding: '12px 0',
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background 0.2s',
      }}
    >
      {children}
    </button>
  );
}
