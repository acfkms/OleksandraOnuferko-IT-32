'use client';
import { useState } from 'react';
export default function ErrorButton() {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) {
    throw new Error('This is a test error for demonstration');
  }
  return (
    <button
      onClick={() => setShouldThrow(true)}
      style={{ backgroundColor: '#DE1A58', marginTop: '20px' }}
    >
      Trigger Test Error
    </button>
  );
}