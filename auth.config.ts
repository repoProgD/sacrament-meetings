// auth.config.ts
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const path = nextUrl.pathname;

            const isPrivate =
                path === '/meetings/new' || /^\/meetings\/\d+\/edit$/.test(path);

            if (isPrivate) {
                return isLoggedIn; // false -> redirect to /login
            }

            if (path === '/login' && isLoggedIn) {
                return Response.redirect(new URL('/meetings', nextUrl));
            }

            return true;
        },
    },
    providers: [],
} satisfies NextAuthConfig;