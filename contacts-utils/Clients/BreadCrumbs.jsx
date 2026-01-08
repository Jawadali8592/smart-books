'use client';

import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const BreadCrumbs = ({ parentRoute, parentRoutePath }) => {
    const pathname = usePathname();
    const { main_url } = main_url_hook();

    // Extract the route name
    const routeNameArray = pathname?.split('/')[4]?.split('-') || [];

    // Capitalize the first letter of each word
    const capitalizedRouteName = routeNameArray.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

    // console.log(capitalizedRouteName); // For debugging

    return (
        <div>
            <ul className="flex space-x-2 p-6 text-[14px] rtl:space-x-reverse">
                <li>
                    <DynamicLinkCover link={`${main_url}${parentRoutePath}`} className="text-primary hover:underline">
                        {parentRoute}
                    </DynamicLinkCover>
                </li>

                <li className="text-blackbefore:content-['.'] ltr:before:mr-2 rtl:before:ml-2">
                    <span>{capitalizedRouteName || 'Customer'}</span>
                </li>
            </ul>
            {/* <h1 className="text-2xl font-bold">{capitalizedRouteName || 'Customer'}</h1> */}
        </div>
    );
};

export default BreadCrumbs;
