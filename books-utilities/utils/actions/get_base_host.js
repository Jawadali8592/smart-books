'use server';
import { headers } from 'next/headers';

export default async function getHost() {
    const base = `${headers().get('x-forwarded-proto')}://${headers().get('host')}`;


    const filteredUrl = base.replace(/(^\w+:|^)\/\//, '');

    const currentSubdomain = filteredUrl.split('.')[0];

    return currentSubdomain;
}
