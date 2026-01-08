'use server';
import { headers } from 'next/headers';
import { pathname } from 'next-extra/pathname';

export default async function getpath() {
    const base = `${headers().get('x-forwarded-proto')}://${headers().get('host')}`;
    // const referer = headers().get('referer');

    const fullUrl = new URL(pathname(), base);
    const path = fullUrl.pathname;
    //  console.log(path)
    return path;
}
