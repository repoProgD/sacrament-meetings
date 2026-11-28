// lib/users-db.ts
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export interface User {
    id: number;
    email: string;
    passwordHash: string;
}

export async function getUserByEmail(email: string): Promise<User | null> {
    const rows = await sql`
        SELECT id, email, password_hash AS "passwordHash"
        FROM users
        WHERE email = ${email.toLowerCase()}
    `;

    return (rows[0] as unknown as User) ?? null;
}