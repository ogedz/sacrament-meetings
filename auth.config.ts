import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      // Allow everyone to access the homepage.
      if (pathname === '/') {
        return true;
      }

      // Allow signed-out visitors to access the login page.
      if (pathname.startsWith('/login')) {
        if (isLoggedIn) {
          return Response.redirect(new URL('/meetings', nextUrl));
        }

        return true;
      }

      // All other pages require authentication.
      return isLoggedIn;
    },
  },

  providers: [],
} satisfies NextAuthConfig;