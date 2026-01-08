'use server';
import { headers } from 'next/headers';
import { pathname } from 'next-extra/pathname';
import getpath from '../get_path';
export default async function getfull_url_ssr_fn() {
    const headersInstance = headers();
    const host = headersInstance.get('host'); // e.g., "localhost:3000" or yourdomain.com
    const protocol = headersInstance.get('x-forwarded-proto') || 'http';

      const currentUrl = await getpath();

    const fullUrl = `${protocol}://${host}${currentUrl}`;

    return fullUrl;
}
