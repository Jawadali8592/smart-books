'use server';
import { SignJWT } from 'jose';

export const generateUserToken = async (data) => {
    // Convert string to Uint8Array
    const secret = new TextEncoder().encode(process.env.SECRET_KEY);
    const token = await new SignJWT(data).setProtectedHeader({ alg: 'HS256' }).sign(secret);
    return token;
};
