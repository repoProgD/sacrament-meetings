// components/AuthButton.tsx
import Link from 'next/link';
import { auth } from '@/auth';
import { logout } from '@/lib/actions';

export default async function AuthButton() {
    const session = await auth();

    if (!session?.user) {
        return (
            <Link href="/login" className="text-gray-300 hover:text-green-300">
                Log in
            </Link>
        );
    }

    return (
        <form action={logout} className="flex items-center gap-3">
            <span className="text-sm text-gray-300">{session.user.email}</span>
            <button
                type="submit"
                className="rounded bg-indigo-800 px-3 py-1 text-white hover:bg-indigo-700"
            >
                Log out
            </button>
        </form>
    );
}