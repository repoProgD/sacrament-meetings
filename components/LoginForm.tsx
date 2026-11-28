// components/LoginForm.tsx
'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/lib/actions';

const inputClass =
    'w-full rounded border border-slate-600 bg-slate-800 p-2 text-white outline-none ring-indigo-400 placeholder:text-slate-400 [color-scheme:dark] focus:ring-2';

export default function LoginForm() {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get('callbackUrl') || '/meetings';

    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined
    );

    return (
        <form action={formAction} className="max-w-md space-y-6">
            <div>
                <label htmlFor="email" className="mb-2 block">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClass}
                />
            </div>

            <div>
                <label htmlFor="password" className="mb-2 block">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    className={inputClass}
                />
            </div>

            <input type="hidden" name="redirectTo" value={callbackUrl} />

            <div aria-live="polite">
                {errorMessage ? (
                    <p className="text-sm text-red-600">{errorMessage}</p>
                ) : null}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="rounded bg-indigo-800 px-5 py-2 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Logging in...' : 'Log in'}
            </button>
        </form>
    );
}