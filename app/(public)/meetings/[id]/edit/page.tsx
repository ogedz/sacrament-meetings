import MeetingForm from '@/components/MeetingForm';
import { updateMeeting } from '@/lib/actions';
import { getMeetingById } from '@/lib/meetings-db';
import { notFound } from 'next/navigation';

export default async function EditMeetingPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const meeting = await getMeetingById(Number(resolvedParams.id));

  if (!meeting) notFound();

  const updateAction = updateMeeting.bind(null, resolvedParams.id);

  return (
    <div className="p-6">
      <MeetingForm action={updateAction} isEdit defaultValues={meeting} />
    </div>
  );
}