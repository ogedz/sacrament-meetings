
import Link from 'next/link';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';
import { MeetingSearch } from '@/components/MeetingSearch';
import { Pagination } from '@/components/Pagination';
import MeetingCard from '@/components/MeetingCard';

export default async function MeetingsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? '';
  const currentPage = Math.max(1, Number(searchParams?.page) || 1);

  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-blue-900/10 blur-3xl" />
      <div className="pointer-events-none absolute top-[40%] -left-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page heading */}
        <section className="mb-8 overflow-hidden rounded-3xl border border-white/70 bg-white/60 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Ward Planner
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                All Meetings
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Manage, organize and browse past and upcoming sacrament meetings.
              </p>
            </div>

            <Link
              href="/meetings/new"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition duration-200 hover:-translate-y-0.5 hover:from-blue-900 hover:to-blue-700 sm:w-auto"
            >
              <span className="text-xl leading-none">+</span>
              Create Meeting
            </Link>

          </div>

          {/* Overview */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-6 sm:grid-cols-2">

            <div className="rounded-2xl border border-white/80 bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Meetings displayed
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {meetings.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                On this page
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Current page
              </p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-700">
                {currentPage}
                <span className="text-base font-medium text-slate-400">
                  {' '} / {totalPages}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Meeting records navigation
              </p>
            </div>

          </div>
        </section>

        {/* Search section */}
        <section className="mb-7 rounded-2xl border border-white/70 bg-white/60 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:p-5">
          <div className="mb-3">
            <h2 className="font-bold text-slate-900">
              Find a meeting
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Search your meeting records.
            </p>
          </div>

          <MeetingSearch />
        </section>

        {/* Meeting list */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Meeting Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your sacrament meeting schedule and history.
              </p>
            </div>

            <span className="rounded-full bg-blue-900/10 px-3 py-1 text-xs font-bold text-blue-900">
              {meetings.length} records
            </span>
          </div>

          {meetings.length > 0 ? (
            <div className="grid gap-4">
              {meetings.map((meeting) => (
                <MeetingCard key={meeting.id} meeting={meeting} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/70 bg-white/60 px-6 py-16 text-center shadow-lg backdrop-blur-xl">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
                📅
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                No meetings found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                {query
                  ? 'No meeting records match your search. Try another search term.'
                  : 'You have not created any meetings yet. Create your first meeting to get started.'}
              </p>

              {!query && (
                <Link
                  href="/meetings/new"
                  className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  Create First Meeting
                </Link>
              )}
            </div>
          )}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 rounded-2xl border border-white/70 bg-white/60 p-4 shadow-lg backdrop-blur-xl">
            <Pagination totalPages={totalPages} />
          </div>
        )}


      </div>
    </main>
  );
}
