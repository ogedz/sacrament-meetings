
'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { State } from '@/lib/actions';
import type {
  SacramentMeeting,
  SpeakerItem
} from '@/lib/types';

const initialState: State = {
  message: null,
  errors: {}
};

const inputClass =
  'w-full rounded-xl border border-slate-300/70 bg-white/50 backdrop-blur-md px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10';

const labelClass =
  'mb-2 block text-sm font-semibold text-slate-700';

export default function MeetingForm({
  action,
  isEdit,
  defaultValues
}: {
  action: any;
  isEdit?: boolean;
  defaultValues?: SacramentMeeting;
}) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  const ErrorMessage = ({ name }: { name: string }) => {
    const errors =
      state.errors?.[name as keyof typeof state.errors];

    if (!errors?.length) return null;

    return (
      <div aria-live="polite" className="mt-1 space-y-1">
        {errors.map((err: string) => (
          <p key={err} className="text-xs font-medium text-red-600">
            {err}
          </p>
        ))}
      </div>
    );
  };

  const Section = ({
    title,
    description,
    children
  }: {
    title: string;
    description?: string;
    children: React.ReactNode;
  }) => (
    <section className="space-y-5 rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm backdrop-blur-xl sm:p-6">
      <div className="border-b border-slate-200/70 pb-3">
        <h3 className="text-base font-bold text-slate-900">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-xs text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );

  const Field = ({
    label,
    id,
    children
  }: {
    label: string;
    id: string;
    children: React.ReactNode;
  }) => (
    <div className="min-w-0">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );

  const HymnFields = ({
    prefix,
    title,
    hymn
  }: {
    prefix: string;
    title: string;
    hymn?: { number: number; title: string };
  }) => (
    <Section title={title}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[120px_1fr]">
        <Field label="Hymn Number" id={`${prefix}HymnNumber`}>
          <input
            type="number"
            min="1"
            id={`${prefix}HymnNumber`}
            name={`${prefix}HymnNumber`}
            defaultValue={hymn?.number ?? ''}
            placeholder="Number"
            className={inputClass}
          />
        </Field>

        <Field label="Hymn Title" id={`${prefix}HymnTitle`}>
          <input
            type="text"
            id={`${prefix}HymnTitle`}
            name={`${prefix}HymnTitle`}
            defaultValue={hymn?.title ?? ''}
            placeholder="Enter hymn title"
            className={inputClass}
          />
        </Field>
      </div>
    </Section>
  );

  const existingSpeakers = defaultValues?.speakers ?? [];

  const speakerSlots: (SpeakerItem | undefined)[] = [
    existingSpeakers[0],
    existingSpeakers[1],
    existingSpeakers[2]
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-white to-emerald-50 px-3 py-8 sm:px-6">

      {/* Background decoration */}
      <div className="pointer-events-none fixed -left-32 top-10 h-80 w-80 rounded-full bg-blue-900/10 blur-3xl" />

      <div className="pointer-events-none fixed -right-32 bottom-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl space-y-6">

        {/* Page heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Ward Planner
            </p>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {isEdit ? 'Edit Meeting' : 'Create Meeting'}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Organize and manage your sacrament meeting programme.
            </p>
          </div>

          <Link
            href="/meetings"
            className="inline-flex w-fit items-center justify-center rounded-xl border border-slate-300 bg-white/60 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            ← Back to Meetings
          </Link>
        </div>

        {/* Main form */}
        <form
          action={formAction}
          className="space-y-5 rounded-3xl border border-white/80 bg-white/45 p-4 shadow-2xl shadow-slate-900/5 backdrop-blur-2xl sm:p-7"
        >

          {/* Meeting Information */}
          <Section
            title="Meeting Information"
            description="Set the meeting date and identify meeting leadership."
          >
            <Field label="Meeting Date" id="date">
              <input
                type="date"
                id="date"
                name="date"
                required
                defaultValue={defaultValues?.date}
                className={inputClass}
              />
              <ErrorMessage name="date" />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Presiding" id="presiding">
                <input
                  id="presiding"
                  name="presiding"
                  defaultValue={defaultValues?.presiding}
                  placeholder="Presiding officer"
                  className={inputClass}
                />
                <ErrorMessage name="presiding" />
              </Field>

              <Field label="Conducting" id="conducting">
                <input
                  id="conducting"
                  name="conducting"
                  defaultValue={defaultValues?.conducting}
                  placeholder="Conducting officer"
                  className={inputClass}
                />
                <ErrorMessage name="conducting" />
              </Field>
            </div>
          </Section>

          {/* Opening Hymn */}
          <HymnFields
            prefix="opening"
            title="Opening Hymn"
            hymn={defaultValues?.openingHymn}
          />

          {/* Opening Prayer */}
          <Section title="Opening Prayer">
            <Field
              label="Person Offering Opening Prayer"
              id="openingPrayer"
            >
              <input
                id="openingPrayer"
                name="openingPrayer"
                defaultValue={defaultValues?.openingPrayer}
                placeholder="Enter person's name"
                className={inputClass}
              />
              <ErrorMessage name="openingPrayer" />
            </Field>
          </Section>

          {/* Ward and Stake Business */}
          <Section
            title="Ward & Stake Business"
            description="Record announcements and important business."
          >
            <Field label="Ward Business" id="wardBusiness">
              <textarea
                id="wardBusiness"
                name="wardBusiness"
                rows={4}
                defaultValue={
                  defaultValues?.wardBusiness
                    ?.map(item => item.description)
                    .join('\n') ?? ''
                }
                placeholder="Enter each ward business item on a new line..."
                className={inputClass}
              />
            </Field>

            <Field label="Stake Business" id="stakeBusiness">
              <select
                id="stakeBusiness"
                name="stakeBusiness"
                defaultValue={String(
                  defaultValues?.stakeBusiness ?? false
                )}
                className={inputClass}
              >
                <option value="false">No</option>
                <option value="true">Yes</option>
              </select>
            </Field>
          </Section>

          {/* Sacrament Hymn */}
          <HymnFields
            prefix="sacrament"
            title="Sacrament Hymn"
            hymn={defaultValues?.sacramentHymn}
          />

          {/* Speakers */}
          <Section
            title="Speakers & Musical Numbers"
            description="Add up to three speakers or musical presentations."
          >
            {speakerSlots.map((speaker, index) => {
              const number = index + 1;

              return (
                <div
                  key={number}
                  className="space-y-4 rounded-xl border border-slate-200/70 bg-white/35 p-4"
                >
                  <h4 className="text-sm font-bold text-slate-800">
                    Presentation {number}
                  </h4>

                  <Field
                    label="Name"
                    id={`speaker${number}`}
                  >
                    <input
                      id={`speaker${number}`}
                      name={`speaker${number}`}
                      defaultValue={speaker?.name ?? ''}
                      placeholder="Enter name"
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Topic / Description"
                    id={`speaker${number}Topic`}
                  >
                    <input
                      id={`speaker${number}Topic`}
                      name={`speaker${number}Topic`}
                      defaultValue={speaker?.topic ?? ''}
                      placeholder="Enter topic or description"
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Presentation Type"
                    id={`speaker${number}Type`}
                  >
                    <select
                      id={`speaker${number}Type`}
                      name={`speaker${number}Type`}
                      defaultValue={speaker?.type ?? 'speaker'}
                      className={inputClass}
                    >
                      <option value="speaker">Speaker</option>
                      <option value="musical-number">
                        Musical Number
                      </option>
                    </select>
                  </Field>
                </div>
              );
            })}
          </Section>

          {/* Closing Hymn */}
          <HymnFields
            prefix="closing"
            title="Closing Hymn"
            hymn={defaultValues?.closingHymn}
          />

          {/* Closing Prayer */}
          <Section title="Closing Prayer">
            <Field
              label="Person Offering Closing Prayer"
              id="closingPrayer"
            >
              <input
                id="closingPrayer"
                name="closingPrayer"
                defaultValue={defaultValues?.closingPrayer}
                placeholder="Enter person's name"
                className={inputClass}
              />
              <ErrorMessage name="closingPrayer" />
            </Field>
          </Section>

          {/* Server action message */}
          {state.message && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm font-medium text-red-700"
            >
              {state.message}
            </div>
          )}

          {/* Form buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200/70 pt-5 sm:flex-row sm:justify-end">

            <Link
              href="/meetings"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-900 to-blue-800 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Saving...
                </>
              ) : (
                isEdit ? 'Update Meeting →' : 'Save Meeting →'
              )}
            </button>
          </div>

        </form>

      </div>
    </main>
  );
}
