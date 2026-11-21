import Link from 'next/link';
import type { SacramentMeeting } from '@/lib/types';
import { deleteMeeting } from '@/lib/actions';

export default function MeetingCard({ meeting }: { meeting: SacramentMeeting }) {
  // Server Action for the delete form
  async function handleDelete() {
    'use server';
    await deleteMeeting(String(meeting.id));
  }

  return (
    <div className="border p-4 rounded shadow-sm bg-white text-gray-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 className="text-xl font-bold">{meeting.date} - {meeting.meetingType}</h2>
        <p className="text-sm text-gray-600">Presiding: {meeting.presiding}</p>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Edit Link */}
        <Link 
          href={`/meetings/${meeting.id}/edit`} 
          className="text-blue-600 hover:text-blue-800 font-medium underline"
        >
          Edit
        </Link>

        {/* Delete Form */}
        <form action={handleDelete}>
          <button 
            type="submit" 
            className="text-red-600 hover:text-red-800 font-medium underline"
          >
            Delete
          </button>
        </form>

        {/* View Details Link */}
        <Link 
          href={`/meetings/${meeting.id}`} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}