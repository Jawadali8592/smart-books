'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';

const Dynamic_link = ({ path, title }) => {

    const pathname = usePathname()
    console.log(pathname)

    // Get the current path and combine it with your relative path
    const dynamicUrl = `${pathname}${path}`;
    return (
        <>
            <Link href={dynamicUrl}>{title}</Link>
        </>
    );
};

export default Dynamic_link;
