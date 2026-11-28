
import Link from 'next/link';
import type { SacramentMeeting } from '@/lib/types';
import { deleteMeeting } from '@/lib/actions';

export default function MeetingCard({
  meeting,
}: {
  meeting: SacramentMeeting;
}) {
  async function handleDelete() {
    'use server';
    await deleteMeeting(String(meeting.id));
  }

  const formattedDate = new Date(
    `${meeting.date}T00:00:00`
  ).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const meetingType = meeting.meetingType
    .replace('-', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/65 backdrop-blur-xl shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Decorative accent */}
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-900 to-emerald-500" />

      <div className="flex flex-col gap-5 p-5 sm:p-6 sm:flex-row sm:items-center sm:justify-between">

        {/* Meeting information */}
        <div className="min-w-0">

          <div className="flex flex-wrap items-center gap-3 mb-3">

            <span className="rounded-lg bg-blue-900/10 px-3 py-1 text-xs font-semibold text-blue-900">
              {meetingType}
            </span>

            <span className="text-xs text-slate-500">
              Meeting #{meeting.id}
            </span>

          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {formattedDate}
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">
              Presiding:
            </span>{' '}
            {meeting.presiding}
          </p>

        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">

          <Link
            href={`/meetings/${meeting.id}`}
            className="rounded-xl bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition hover:bg-blue-800"
          >
            View Details
          </Link>

          <Link
            href={`/meetings/${meeting.id}/edit`}
            className="rounded-xl border border-slate-300 bg-white/70 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Edit
          </Link>

          <form action={handleDelete}>
            <button
              type="submit"
              className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              Delete
            </button>
          </form>

        </div>

      </div>
    </article>
  );
}
