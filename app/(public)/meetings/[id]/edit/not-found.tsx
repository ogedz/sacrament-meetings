import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-bold text-red-600">Meeting Not Found</h1>
      <Link href="/meetings" className="text-blue-600 underline mt-4 block">Back to Meetings</Link>
    </div>
  );
}