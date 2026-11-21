'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { State } from '@/lib/actions';
import type { SacramentMeeting } from '@/lib/types';

const initialState: State = { message: null, errors: {} };

export default function MeetingForm({ 
  action, 
  isEdit, 
  defaultValues 
}: { 
  action: any, 
  isEdit?: boolean, 
  defaultValues?: SacramentMeeting 
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="bg-white p-6 rounded shadow text-gray-900 max-w-2xl mx-auto space-y-4">
      <h2 className="text-2xl font-bold mb-4">{isEdit ? 'Edit Meeting' : 'Create Meeting'}</h2>
      
      {/* Date */}
      <div>
        <label htmlFor="date" className="block font-medium">Meeting Date</label>
        <input type="date" id="date" name="date" required defaultValue={defaultValues?.date} className="w-full border p-2 rounded" />
        <div id="date-error" aria-live="polite">
          {state.errors?.date?.map((err: string) => <p key={err} className="text-red-500 text-sm">{err}</p>)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="presiding" className="block font-medium">Presiding</label>
          <input id="presiding" name="presiding" defaultValue={defaultValues?.presiding} className="w-full border p-2 rounded" />
          <div id="presiding-error" aria-live="polite">{state.errors?.presiding?.map((err: string) => <p key={err} className="text-red-500 text-sm">{err}</p>)}</div>
        </div>
        <div>
          <label htmlFor="conducting" className="block font-medium">Conducting</label>
          <input id="conducting" name="conducting" defaultValue={defaultValues?.conducting} className="w-full border p-2 rounded" />
          <div id="conducting-error" aria-live="polite">{state.errors?.conducting?.map((err: string) => <p key={err} className="text-red-500 text-sm">{err}</p>)}</div>
        </div>
      </div>

      {/* Opening Hymn */}
      <div className="grid grid-cols-4 gap-2">
        <div className="col-span-1">
          <label htmlFor="openingHymnNumber" className="block font-medium">Hymn #</label>
          <input id="openingHymnNumber" name="openingHymnNumber" defaultValue={defaultValues?.openingHymn?.number} className="w-full border p-2 rounded" />
        </div>
        <div className="col-span-3">
          <label htmlFor="openingHymnTitle" className="block font-medium">Opening Hymn Title</label>
          <input id="openingHymnTitle" name="openingHymnTitle" defaultValue={defaultValues?.openingHymn?.title} className="w-full border p-2 rounded" />
        </div>
      </div>

      <div>
        <label htmlFor="openingPrayer" className="block font-medium">Opening Prayer</label>
        <input id="openingPrayer" name="openingPrayer" defaultValue={defaultValues?.openingPrayer} className="w-full border p-2 rounded" />
        <div id="op-error" aria-live="polite">{state.errors?.openingPrayer?.map((err: string) => <p key={err} className="text-red-500 text-sm">{err}</p>)}</div>
      </div>

      {/* Sacrament Hymn */}
      <div className="grid grid-cols-4 gap-2">
        <div className="col-span-1">
          <label htmlFor="sacramentHymnNumber" className="block font-medium">Hymn #</label>
          <input id="sacramentHymnNumber" name="sacramentHymnNumber" defaultValue={defaultValues?.sacramentHymn?.number} className="w-full border p-2 rounded" />
        </div>
        <div className="col-span-3">
          <label htmlFor="sacramentHymnTitle" className="block font-medium">Sacrament Hymn Title</label>
          <input id="sacramentHymnTitle" name="sacramentHymnTitle" defaultValue={defaultValues?.sacramentHymn?.title} className="w-full border p-2 rounded" />
        </div>
      </div>

      {/* Closing Hymn */}
      <div className="grid grid-cols-4 gap-2">
        <div className="col-span-1">
          <label htmlFor="closingHymnNumber" className="block font-medium">Hymn #</label>
          <input id="closingHymnNumber" name="closingHymnNumber" defaultValue={defaultValues?.closingHymn?.number} className="w-full border p-2 rounded" />
        </div>
        <div className="col-span-3">
          <label htmlFor="closingHymnTitle" className="block font-medium">Closing Hymn Title</label>
          <input id="closingHymnTitle" name="closingHymnTitle" defaultValue={defaultValues?.closingHymn?.title} className="w-full border p-2 rounded" />
        </div>
      </div>

      <div>
        <label htmlFor="closingPrayer" className="block font-medium">Closing Prayer</label>
        <input id="closingPrayer" name="closingPrayer" defaultValue={defaultValues?.closingPrayer} className="w-full border p-2 rounded" />
        <div id="cp-error" aria-live="polite">{state.errors?.closingPrayer?.map((err: string) => <p key={err} className="text-red-500 text-sm">{err}</p>)}</div>
      </div>

      {state.message && <p className="text-red-600 font-bold mb-4">{state.message}</p>}

      <div className="flex gap-4 pt-4 border-t">
        <button type="submit" disabled={isPending} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
          {isPending ? 'Saving...' : 'Save Meeting'}
        </button>
        <Link href="/meetings" className="bg-gray-200 px-4 py-2 rounded">Cancel</Link>
      </div>
    </form>
  );
}