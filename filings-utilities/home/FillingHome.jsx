'use client';
import GlobalTab from '@/components/components/GlobalTab';
import React, { useState } from 'react';
import FillingHomeOverview from './FillingHomeOverview';
import Link from 'next/link';

export default function FillingHome() {
    const [tab, setTab] = useState('Overview');
    const data = [
        {
            name: 'Overview',
            isdisable: false,
        },
        {
            name: 'Getting Started',
            isdisable: true,
        },
        {
            name: 'Announcements',
            isdisable: true,
            content: [''],
        },
        {
            name: 'Recent Updates',
            isdisable: true,
        },
        {
            name: 'Quick Links',
            isdisable: true,
        },
    ];

    return (
        <div>
            <ul className="flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        Filings
                    </Link>
                </li>
                <li className="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
                    <span>Overview</span>
                </li>
            </ul>
            <GlobalTab data={data} tab={tab} setTab={setTab} />
            {tab === 'Overview' && <FillingHomeOverview />}
        </div>
    );
}
