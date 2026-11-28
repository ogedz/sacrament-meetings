import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';
import { getUserByEmail } from '@/lib/data';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        
        // 1. Get user from DB
        const user = await getUserByEmail(email);
        if (!user) return null;

        // 2. Compare passwords
        const passwordsMatch = await bcrypt.compare(password, user.password_hash);
        
        // THIS LOG WILL TELL US EXACTLY WHAT IS HAPPENING 👇
        console.log("LOGIN ATTEMPT:", { email, passwordsMatch });

        if (passwordsMatch) {
          return { id: user.id.toString(), name: user.name, email: user.email };
        }

        return null;
      },
    }),
  ],
});