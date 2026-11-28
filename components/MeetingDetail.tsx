 'use client';

import type { SacramentMeeting } from '@/lib/types';

export default function MeetingDetail({
  meeting,
}: {
  meeting: SacramentMeeting;
}) {
  const formattedDate = new Date(
    `${meeting.date}T00:00:00`
  ).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const meetingType = meeting.meetingType
    .replace('-', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50 px-4 py-8 sm:px-6 print:bg-white print:px-0 print:py-0">

      {/* Decorative background */}
      <div className="pointer-events-none fixed -right-24 -top-32 h-96 w-96 rounded-full bg-blue-900/10 blur-3xl print:hidden" />
      <div className="pointer-events-none fixed -bottom-32 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl print:hidden" />

      <div className="relative z-10 mx-auto max-w-4xl">

        {/* Programme */}
        <article className="overflow-hidden rounded-3xl border border-white/70 bg-white/75 shadow-xl shadow-slate-900/5 backdrop-blur-xl print:rounded-none print:border-0 print:bg-white print:shadow-none">

          {/* Programme heading */}
          <header className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-emerald-900 px-6 py-10 text-center text-white print:bg-blue-950 sm:px-10">

            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative z-10">

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-200">
                Ward Planner
              </p>

              <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-emerald-400" />

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Sacrament Meeting
              </h1>

              <p className="mt-3 text-sm font-medium text-blue-100 sm:text-base">
                {formattedDate}
              </p>

              <span className="mt-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
                {meetingType}
              </span>

            </div>
          </header>

          {/* Presiding information */}
          <section className="grid grid-cols-1 gap-3 border-b border-slate-200/70 bg-white/50 p-5 sm:grid-cols-2 sm:p-7">

            <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Presiding
              </p>
              <p className="mt-2 font-bold text-slate-900">
                {meeting.presiding}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Conducting
              </p>
              <p className="mt-2 font-bold text-slate-900">
                {meeting.conducting}
              </p>
            </div>

          </section>

          {/* Programme contents */}
          <div className="space-y-8 p-5 sm:p-8">

            {/* Announcements */}
            {meeting.announcements && meeting.announcements.length > 0 && (
              <section>
                <SectionHeading title="Announcements" />

                <ul className="mt-4 space-y-3">
                  {meeting.announcements.map((announcement, index) => (
                    <li
                      key={index}
                      className="flex gap-3 rounded-xl bg-emerald-50/70 p-4 text-sm leading-6 text-slate-700"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                      {announcement}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Opening */}
            <section>
              <SectionHeading title="Opening" />

              <div className="mt-4 space-y-4">
                <ProgrammeItem
                  label="Opening Hymn"
                  value={`${meeting.openingHymn.number}. ${meeting.openingHymn.title}`}
                />

                <ProgrammeItem
                  label="Opening Prayer"
                  value={meeting.openingPrayer}
                />
              </div>
            </section>

            {/* Ward business */}
            {meeting.wardBusiness.length > 0 && (
              <section>
                <SectionHeading title="Ward Business" />

                <ul className="mt-4 space-y-3">
                  {meeting.wardBusiness.map((business, index) => (
                    <li
                      key={index}
                      className="flex gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-4 text-sm text-slate-700"
                    >
                      <span className="font-bold text-emerald-600">
                        {index + 1}.
                      </span>
                      {business.description}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Sacrament */}
            <section>
              <SectionHeading title="The Sacrament" />

              <div className="mt-4 rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Sacrament Hymn
                </p>

                <p className="mt-2 font-bold text-slate-900">
                  {meeting.sacramentHymn.number}. {meeting.sacramentHymn.title}
                </p>
              </div>
            </section>

            {/* Speakers */}
            <section>
              <SectionHeading title="Speakers & Musical Numbers" />

              {meeting.speakers.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {meeting.speakers.map((speaker, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-white/70 p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-900/10 text-sm font-bold text-blue-900">
                        {index + 1}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-900">
                          {speaker.name}
                        </p>

                        {speaker.topic && (
                          <p className="mt-1 text-sm text-slate-600">
                            {speaker.topic}
                          </p>
                        )}

                        {speaker.type === 'musical-number' && (
                          <span className="mt-2 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                            Musical Number
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500">
                  No speakers or musical numbers have been added.
                </p>
              )}
            </section>

            {/* Closing */}
            <section>
              <SectionHeading title="Closing" />

              <div className="mt-4 space-y-4">
                <ProgrammeItem
                  label="Closing Hymn"
                  value={`${meeting.closingHymn.number}. ${meeting.closingHymn.title}`}
                />

                <ProgrammeItem
                  label="Closing Prayer"
                  value={meeting.closingPrayer}
                />
              </div>
            </section>

          </div>

          {/* Sunday Schedule */}
          <footer className="border-t border-slate-200/70 bg-slate-50/70 px-4 py-7 text-center sm:px-6">

            <p className="text-sm font-semibold text-slate-700">
              Thank you for worshipping with us.
            </p>

            <div className="mx-auto mt-5 max-w-2xl">

              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                Our Sunday Schedule
              </h2>

              <div className="grid gap-3 sm:grid-cols-3">

                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-4 shadow-sm">
                  <p className="font-semibold text-blue-900">
                    Sacrament Meeting
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    9:00 AM – 10:00 AM
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 p-4 shadow-sm">
                  <p className="font-semibold text-emerald-800">
                    Come, Follow Me
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    10:00 AM – 10:25 AM
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-4 shadow-sm">
                  <p className="font-semibold text-blue-900">
                    Elder Quorum / Relief Society
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    10:30 AM – 11:00 AM
                  </p>
                </div>

              </div>
            </div>

            <p className="mt-5 text-xs font-medium text-slate-500">
              Every Sunday
            </p>

          </footer>

        </article>

        {/* Print action */}
        <div className="mt-6 flex justify-center print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-950 to-blue-800 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:from-blue-900 hover:to-blue-700"
          >
            <span>🖨</span>
            Print Meeting Programme
          </button>
        </div>

      </div>

      {/* Print-specific styles */}
      <style jsx global>{`
        
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }

          html,
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* Hide the website navigation and global footer */
          .site-header,
          .site-footer {
            display: none !important;
          }

          /* Keep the meeting programme visible */
          main {
            min-height: auto !important;
            padding: 0 !important;
            background: white !important;
            overflow: visible !important;
          }

          article {
            break-inside: auto;
            overflow: visible !important;
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }

          section {
            break-inside: avoid;
          }

          /* Preserve the Sunday Schedule footer */
          article > footer {
            display: block !important;
            break-inside: avoid;
          }

          /* Hide the print button */
          .print\:hidden {
            display: none !important;
          }
        }

      `}</style>

    </main>
  );
}

/* Reusable programme section heading */
function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
      <div className="h-6 w-1 rounded-full bg-emerald-500" />
      <h2 className="text-lg font-extrabold text-slate-900">
        {title}
      </h2>
    </div>
  );
}

/* Reusable programme item */
function ProgrammeItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-sm font-semibold leading-6 text-slate-800">
        {value}
      </p>
    </div>
  );
}