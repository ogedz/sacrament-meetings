import MeetingForm from '@/components/MeetingForm';
import { createMeeting } from '@/lib/actions';

export default function NewMeetingPage() {
  return (
    <div className="p-6">
      <MeetingForm action={createMeeting} />
    </div>
  );
}