'use client';

import Link from 'next/link';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-bold text-red-600">Something went wrong!</h1>
      <p className="text-gray-600 mt-2">{error.message || 'An unexpected error occurred.'}</p>
      <div className="mt-6 flex gap-4 justify-center">
        <button onClick={reset} className="bg-blue-600 text-white px-4 py-2 rounded">Try Again</button>
        <Link href="/meetings" className="bg-gray-200 px-4 py-2 rounded">Go Back</Link>
      </div>
    </div>
  );
}