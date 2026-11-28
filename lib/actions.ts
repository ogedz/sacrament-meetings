
'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { neon } from '@neondatabase/serverless';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

// --------------------------------------------------
// DATABASE
// --------------------------------------------------

const sql = neon(process.env.DATABASE_URL!);

// --------------------------------------------------
// AUTHENTICATION
// --------------------------------------------------

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong.';
      }
    }

    throw error;
  }
}

// --------------------------------------------------
// VALIDATION SCHEMA
// --------------------------------------------------

const MeetingFormSchema = z.object({
  date: z.string().trim().min(1, 'Date is required.'),

  presiding: z.string().trim().min(2, 'Presiding leader is required.'),

  conducting: z.string().trim().min(2, 'Conducting leader is required.'),

  openingHymnNumber: z.string().trim().min(1, 'Opening hymn number required.'),
  openingHymnTitle: z.string().trim().min(2, 'Opening hymn title required.'),

  openingPrayer: z.string().trim().min(2, 'Opening prayer is required.'),

  wardBusiness: z.string().optional().default(''),

  stakeBusiness: z.enum(['true', 'false']).default('false'),

  sacramentHymnNumber: z.string().trim().min(1, 'Sacrament hymn number required.'),
  sacramentHymnTitle: z.string().trim().min(2, 'Sacrament hymn title required.'),

  speaker1: z.string().trim().min(2, 'Speaker 1 is required.'),
  speaker1Topic: z.string().optional().default(''),
  speaker1Type: z.enum(['speaker', 'musical-number']).default('speaker'),

  speaker2: z.string().trim().optional().default(''),
  speaker2Topic: z.string().optional().default(''),
  speaker2Type: z.enum(['speaker', 'musical-number']).default('speaker'),

  speaker3: z.string().trim().optional().default(''),
  speaker3Topic: z.string().optional().default(''),
  speaker3Type: z.enum(['speaker', 'musical-number']).default('speaker'),

  // Backwards compatibility with the previous form
  musicalNumber: z.string().optional().default(''),

  closingHymnNumber: z.string().trim().min(1, 'Closing hymn number required.'),
  closingHymnTitle: z.string().trim().min(2, 'Closing hymn title required.'),

  closingPrayer: z.string().trim().min(2, 'Closing prayer is required.'),
});

export type State = {
  errors?: Record<string, string[] | undefined>;
  message?: string | null;
};

// --------------------------------------------------
// FORM DATA HELPER
// --------------------------------------------------

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);

  return typeof value === 'string' ? value : '';
}

function validateMeetingForm(formData: FormData) {
  return MeetingFormSchema.safeParse({
    date: getString(formData, 'date'),

    presiding: getString(formData, 'presiding'),
    conducting: getString(formData, 'conducting'),

    openingHymnNumber: getString(formData, 'openingHymnNumber'),
    openingHymnTitle: getString(formData, 'openingHymnTitle'),

    openingPrayer: getString(formData, 'openingPrayer'),

    wardBusiness: getString(formData, 'wardBusiness'),
    stakeBusiness: getString(formData, 'stakeBusiness') || 'false',

    sacramentHymnNumber: getString(formData, 'sacramentHymnNumber'),
    sacramentHymnTitle: getString(formData, 'sacramentHymnTitle'),

    speaker1: getString(formData, 'speaker1'),
    speaker1Topic: getString(formData, 'speaker1Topic'),
    speaker1Type: getString(formData, 'speaker1Type') || 'speaker',

    speaker2: getString(formData, 'speaker2'),
    speaker2Topic: getString(formData, 'speaker2Topic'),
    speaker2Type: getString(formData, 'speaker2Type') || 'speaker',

    speaker3: getString(formData, 'speaker3'),
    speaker3Topic: getString(formData, 'speaker3Topic'),
    speaker3Type: getString(formData, 'speaker3Type') || 'speaker',

    musicalNumber: getString(formData, 'musicalNumber'),

    closingHymnNumber: getString(formData, 'closingHymnNumber'),
    closingHymnTitle: getString(formData, 'closingHymnTitle'),

    closingPrayer: getString(formData, 'closingPrayer'),
  });
}

// --------------------------------------------------
// PREPARE DATABASE DATA
// --------------------------------------------------

function prepareMeetingData(d: z.infer<typeof MeetingFormSchema>) {

  const openingHymn = {
    number: Number(d.openingHymnNumber),
    title: d.openingHymnTitle,
  };

  const sacramentHymn = {
    number: Number(d.sacramentHymnNumber),
    title: d.sacramentHymnTitle,
  };

  const closingHymn = {
    number: Number(d.closingHymnNumber),
    title: d.closingHymnTitle,
  };

  // Build speakers and musical numbers
  const presentations = [
    {
      name: d.speaker1,
      topic: d.speaker1Topic,
      type: d.speaker1Type,
    },
    {
      name: d.speaker2,
      topic: d.speaker2Topic,
      type: d.speaker2Type,
    },
    {
      name: d.speaker3 || d.musicalNumber,
      topic: d.speaker3 ? d.speaker3Topic : '',
      type: d.speaker3 ? d.speaker3Type : 'musical-number' as const,
    },
  ];

  const speakersArray = presentations
    .filter(item => item.name.trim().length > 0)
    .map(item => ({
      name: item.name.trim(),
      topic: item.topic.trim(),
      type: item.type,
    }));

  // Each line becomes a separate ward business item
  const wardBusinessArray = d.wardBusiness
    .split('\n')
    .map(description => description.trim())
    .filter(description => description.length > 0)
    .map(description => ({ description }));

  return {
    date: d.date,
    presiding: d.presiding,
    conducting: d.conducting,

    openingHymn,
    openingPrayer: d.openingPrayer,

    wardBusiness: wardBusinessArray,
    stakeBusiness: d.stakeBusiness === 'true',

    sacramentHymn,
    speakers: speakersArray,

    closingHymn,
    closingPrayer: d.closingPrayer,
  };
}

// --------------------------------------------------
// CREATE MEETING
// --------------------------------------------------

export async function createMeeting(
  prevState: State,
  formData: FormData
): Promise<State> {

  const validated = validateMeetingForm(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
    };
  }

  const meeting = prepareMeetingData(validated.data);

  try {
    await sql`
      INSERT INTO meetings (
        date,
        meeting_type,
        presiding,
        conducting,
        opening_hymn,
        opening_prayer,
        ward_business,
        stake_business,
        sacrament_hymn,
        speakers,
        closing_hymn,
        closing_prayer
      )
      VALUES (
        ${meeting.date},
        'regular',
        ${meeting.presiding},
        ${meeting.conducting},
        ${JSON.stringify(meeting.openingHymn)},
        ${meeting.openingPrayer},
        ${JSON.stringify(meeting.wardBusiness)},
        ${meeting.stakeBusiness},
        ${JSON.stringify(meeting.sacramentHymn)},
        ${JSON.stringify(meeting.speakers)},
        ${JSON.stringify(meeting.closingHymn)},
        ${meeting.closingPrayer}
      )
    `;

  } catch (error) {
    console.error('Create Meeting DB Error:', error);

    return {
      message: 'Database Error: Failed to create meeting.',
    };
  }

  revalidatePath('/meetings');

  redirect('/meetings');
}

// --------------------------------------------------
// UPDATE MEETING
// --------------------------------------------------

export async function updateMeeting(
  id: string,
  prevState: State,
  formData: FormData
): Promise<State> {

  const validated = validateMeetingForm(formData);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: 'Please correct the highlighted fields.',
    };
  }

  const meeting = prepareMeetingData(validated.data);

  try {
    const result = await sql`
      UPDATE meetings
      SET
        date = ${meeting.date},
        presiding = ${meeting.presiding},
        conducting = ${meeting.conducting},

        opening_hymn = ${JSON.stringify(meeting.openingHymn)},
        opening_prayer = ${meeting.openingPrayer},

        ward_business = ${JSON.stringify(meeting.wardBusiness)},
        stake_business = ${meeting.stakeBusiness},

        sacrament_hymn = ${JSON.stringify(meeting.sacramentHymn)},
        speakers = ${JSON.stringify(meeting.speakers)},

        closing_hymn = ${JSON.stringify(meeting.closingHymn)},
        closing_prayer = ${meeting.closingPrayer}

      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return {
        message: 'Meeting not found. It may have already been deleted.',
      };
    }

  } catch (error) {
    console.error('Update Meeting DB Error:', error);

    return {
      message: 'Database Error: Failed to update meeting.',
    };
  }

  revalidatePath('/meetings');

  redirect('/meetings');
}

// --------------------------------------------------
// DELETE MEETING
// --------------------------------------------------

export async function deleteMeeting(id: string) {

  try {
    const result = await sql`
      DELETE FROM meetings
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      throw new Error('Meeting not found.');
    }

  } catch (error) {
    console.error('Delete Meeting DB Error:', error);

    throw new Error('Failed to delete meeting.');
  }

  revalidatePath('/meetings');
}
