import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import { upsertUser, getUserByEmail } from '@/lib/db/queries';

declare module 'next-auth' {
  interface User {
    isAdmin?: boolean;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      isAdmin: boolean;
    };
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    userId?: string;
    isAdmin?: boolean;
  }
}

function isAdminEmail(email: string): boolean {
  const adminEmails = process.env.ADMIN_EMAILS?.split(',').map((e) => e.trim().toLowerCase()) ?? [];
  return adminEmails.includes(email.toLowerCase());
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      await upsertUser(user.email, user.name ?? null, user.image ?? null);
      return true;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await getUserByEmail(user.email);
        if (dbUser) {
          token.userId = String(dbUser.id);
          token.isAdmin = isAdminEmail(user.email);
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token.userId) {
        session.user.id = token.userId as string;
      }
      session.user.isAdmin = (token.isAdmin as boolean) ?? false;
      return session;
    },
  },
});
