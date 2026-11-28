import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function getUserByEmail(email: string) {
  try {
    const rows = await sql`SELECT * FROM users WHERE email = ${email}`;
    return rows[0] || null;
  } catch (error) {
    console.error('DB Error:', error);
    return null;
  }
}