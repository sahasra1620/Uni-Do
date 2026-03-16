export default function AuthCard({ children }) {
  return (
    <div
      className="bg-white rounded-2xl"
      style={{
        width: '340px',
        minHeight: '471px',
        borderRadius: '24px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
        padding: '32px 28px',
      }}
    >
      {children}
    </div>
  );
}
