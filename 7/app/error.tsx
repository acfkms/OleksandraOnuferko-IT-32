'use client';
export default function ErrorPage({
error,
reset,
}: {
error: Error & { digest?: string };
reset: () => void;
}) {
return (
<div style={{
padding: '40px',
textAlign: 'center',
backgroundColor: '#EBF4F6',
border: '1px solid #EED9B9',
borderRadius: '8px',
}}>
<h2 style={{ color: '#DE1A58' }}>Упс! Біда...</h2>
<p>{error.message}</p>
  <button onClick={() => reset()}>Спробуйте знову</button>
</div>
);
}