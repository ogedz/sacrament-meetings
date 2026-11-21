'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

const MeetingFormSchema = z.object({
  date: z.string().min(1, 'Date is required.'),
  presiding: z.string().min(2, 'Presiding leader is required.'),
  conducting: z.string().min(2, 'Conducting leader is required.'),
  openingHymnNumber: z.string().min(1, 'Hymn number required.'),
  openingHymnTitle: z.string().min(2, 'Hymn title required.'),
  openingPrayer: z.string().min(2, 'Opening prayer is required.'),
  sacramentHymnNumber: z.string().min(1, 'Hymn number required.'),
  sacramentHymnTitle: z.string().min(2, 'Hymn title required.'),
  closingHymnNumber: z.string().min(1, 'Hymn number required.'),
  closingHymnTitle: z.string().min(2, 'Hymn title required.'),
  closingPrayer: z.string().min(2, 'Closing prayer is required.'),
});

export type State = {
  errors?: {
    date?: string[];
    presiding?: string[];
    conducting?: string[];
    openingHymnNumber?: string[];
    openingHymnTitle?: string[];
    openingPrayer?: string[];
    sacramentHymnNumber?: string[];
    sacramentHymnTitle?: string[];
    closingHymnNumber?: string[];
    closingHymnTitle?: string[];
    closingPrayer?: string[];
  };
  message?: string | null;
};

// CREATE
export async function createMeeting(prevState: State, formData: FormData): Promise<State> {
  const validated = MeetingFormSchema.safeParse({
    date: formData.get('date'),
    presiding: formData.get('presiding'),
    conducting: formData.get('conducting'),
    openingHymnNumber: formData.get('openingHymnNumber'),
    openingHymnTitle: formData.get('openingHymnTitle'),
    openingPrayer: formData.get('openingPrayer'),
    sacramentHymnNumber: formData.get('sacramentHymnNumber'),
    sacramentHymnTitle: formData.get('sacramentHymnTitle'),
    closingHymnNumber: formData.get('closingHymnNumber'),
    closingHymnTitle: formData.get('closingHymnTitle'),
    closingPrayer: formData.get('closingPrayer'),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors, message: 'Missing fields.' };
  }

  const d = validated.data;
  const openingHymn = JSON.stringify({ number: Number(d.openingHymnNumber), title: d.openingHymnTitle });
  const sacramentHymn = JSON.stringify({ number: Number(d.sacramentHymnNumber), title: d.sacramentHymnTitle });
  const closingHymn = JSON.stringify({ number: Number(d.closingHymnNumber), title: d.closingHymnTitle });

  try {
    await sql`
      INSERT INTO meetings (date, meeting_type, presiding, conducting, opening_hymn, opening_prayer, sacrament_hymn, closing_hymn, closing_prayer)
      VALUES (${d.date}, 'regular', ${d.presiding}, ${d.conducting}, ${openingHymn}, ${d.openingPrayer}, ${sacramentHymn}, ${closingHymn}, ${d.closingPrayer})
    `;
  } catch (error) {
    console.error('DB Error:', error);
    return { message: 'Database Error: Failed to create meeting.' };
  }

  revalidatePath('/meetings');
  redirect('/meetings');
  return prevState;
}

// DELETE
export async function deleteMeeting(id: string) {
  try {
    await sql`DELETE FROM meetings WHERE id = ${id}`;
  } catch (error) {
    console.error('Delete Error:', error);
    throw new Error('Failed to delete meeting.');
  }
  revalidatePath('/meetings');
}

// UPDATE
export async function updateMeeting(id: string, prevState: State, formData: FormData): Promise<State> {
  const validated = MeetingFormSchema.safeParse({
    date: formData.get('date'),
    presiding: formData.get('presiding'),
    conducting: formData.get('conducting'),
    openingHymnNumber: formData.get('openingHymnNumber'),
    openingHymnTitle: formData.get('openingHymnTitle'),
    openingPrayer: formData.get('openingPrayer'),
    sacramentHymnNumber: formData.get('sacramentHymnNumber'),
    sacramentHymnTitle: formData.get('sacramentHymnTitle'),
    closingHymnNumber: formData.get('closingHymnNumber'),
    closingHymnTitle: formData.get('closingHymnTitle'),
    closingPrayer: formData.get('closingPrayer'),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors, message: 'Missing fields.' };
  }

  const d = validated.data;
  const openingHymn = JSON.stringify({ number: Number(d.openingHymnNumber), title: d.openingHymnTitle });
  const sacramentHymn = JSON.stringify({ number: Number(d.sacramentHymnNumber), title: d.sacramentHymnTitle });
  const closingHymn = JSON.stringify({ number: Number(d.closingHymnNumber), title: d.closingHymnTitle });

  try {
    await sql`
      UPDATE meetings 
      SET date = ${d.date}, presiding = ${d.presiding}, conducting = ${d.conducting}, 
          opening_hymn = ${openingHymn}, opening_prayer = ${d.openingPrayer}, 
          sacrament_hymn = ${sacramentHymn}, closing_hymn = ${closingHymn}, closing_prayer = ${d.closingPrayer}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error('DB Error:', error);
    return { message: 'Database Error: Failed to update meeting.' };
  }

  revalidatePath('/meetings');
  redirect('/meetings');
  return prevState;
}