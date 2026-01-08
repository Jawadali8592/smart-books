// export const redirect_path = `${process.env.BRYXO_ID}/login?redirectpage=${process.env.Host}`

'use server';
import { headers } from 'next/headers';
import getpath from '@/books-utilities/utils/actions/get_path';

export async function Redirect() {
    return `${process.env.BRYXO_ID}?redirectpage=${process.env.Host}`;
    const currentPath = await getpath();

    const headersInstance = headers();
    const host = headersInstance.get('host'); // e.g., "localhost:3000" or yourdomain.com
    const protocol = headersInstance.get('x-forwarded-proto') || 'http';

    const base = `${protocol}://${host}/books${currentPath}`;

    if (!base && !currentPath) {
        return `${process.env.BRYXO_ID}?redirectpage=${process.env.Host}`;
    }

    const url = `${protocol}://${host}/books${currentPath}`;

    return `${process.env.BRYXO_ID}?redirectpage=${url}`;
}
