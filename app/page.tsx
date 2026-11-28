import Image from 'next/image';
import Link from 'next/link';
import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 py-12 text-center">

      <Image
        src="/church.webp"
        alt="Sacrament meeting chapel"
        width={600}
        height={400}
        className="mb-8 rounded-xl object-cover shadow-lg"
        priority
      />

      <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
        Ward Planner
      </h1>

      <p className="mb-8 max-w-2xl text-lg text-gray-600">
        A simple place to organize sacrament meeting programs and help
        members view upcoming and past meetings.
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">

        {isLoggedIn ? (
          <>
            <Link
              href="/meetings"
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              View All Meetings
            </Link>

            <Link
              href="/meetings/new"
              className="rounded-lg border border-emerald-600 bg-white px-6 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Create Meeting
            </Link>
          </>
        ) : (
          <Link
            href="/login"
            className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Sign In to Continue
          </Link>
        )}

      </div>

    </main>
  );
}