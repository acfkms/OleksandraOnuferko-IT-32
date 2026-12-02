'use client';
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{ padding: '24px', textAlign: 'center' }}>
      <h2>Failed to load data.</h2>
      <p>{error.message}</p>
      <button
        onClick={() => reset()}
        style={{
          padding: '8px 16px',
          border: 'none',
          borderRadius: '4px',
          backgroundColor: '#5334db',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
    </main>
  );
}