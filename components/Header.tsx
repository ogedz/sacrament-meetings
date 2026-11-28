import Link from 'next/link';
import { auth, signOut } from '@/auth';

export default async function Header() {
  const session = await auth();

  return (
    <header className="site-header relative border-b border-emerald-400/20 bg-gradient-to-r from-blue-950 via-blue-900 to-emerald-950 px-4 py-4 shadow-lg shadow-blue-950/10 backdrop-blur-xl">
      
      {/* Emerald accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-transparent" />

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">

        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-white transition hover:text-emerald-300 sm:text-2xl"
        >
          Ward <span className="text-emerald-400">Planner</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">

          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-emerald-300"
          >
            Home
          </Link>

          {session?.user && (
            <>
              <Link
                href="/meetings"
                className="rounded-lg px-3 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-emerald-300"
              >
                Meetings
              </Link>

              <form
                action={async () => {
                  'use server';
                  await signOut({ redirectTo: '/' });
                }}
              >
                <button
                  type="submit"
                  className="rounded-lg border border-red-300/30 bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-100 transition hover:border-red-300/50 hover:bg-red-500/30"
                >
                  Sign Out
                </button>
              </form>
            </>
          )}

          {!session?.user && (
            <Link
              href="/login"
              className="rounded-lg border border-emerald-300/40 bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-md shadow-emerald-950/20 transition hover:bg-emerald-400"
            >
              Sign In
            </Link>
          )}

        </nav>
      </div>
    </header>
  );
}