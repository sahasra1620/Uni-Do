export default function InputField({ label, type = 'text', placeholder, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-poppins text-dark-green font-medium">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          background: 'rgba(186,200,177,0.5)',
          borderRadius: '12px',
          border: error ? '1px solid #e53e3e' : '1px solid transparent',
          padding: '10px 14px',
          fontSize: '14px',
          fontFamily: 'Poppins, sans-serif',
          outline: 'none',
          width: '100%',
        }}
      />
      {error && (
        <span className="text-xs text-red-500 font-poppins">{error}</span>
      )}
    </div>
  );
}
