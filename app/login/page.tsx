// app/login/page.tsx
import { Suspense } from 'react';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="mb-8 text-3xl font-bold">Log in</h1>
            <Suspense fallback={<p>Loading...</p>}>
                <LoginForm />
            </Suspense>
        </div>
    );
}