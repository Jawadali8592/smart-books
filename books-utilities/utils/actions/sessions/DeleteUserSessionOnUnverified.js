'use server';
import { cookies } from 'next/headers';

export default async function DeleteUserSessionOnUnverified() {
    try {
        const cookie = cookies();
        cookie.delete('sessionId');
    } catch (error) {
        console.log(error?.message);
    }
}
