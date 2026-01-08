'use client';
import ComponentsDashboardAnalytics from '@/components/dashboard/components-dashboard-analytics';
import ComponentsDashboardSales from '@/components/dashboard/components-dashboard-sales';
import HomeHead from '@/components/Home/HomeHead';
import React, { useState } from 'react';

export default function HomeMain({ user }) {
    const [tabs, setTabs] = useState('Overview');
    const toggleTabs = (name) => {
        setTabs(name);
    };

    const tabData = [
        {
            name: 'Overview',
        },
        // {
        //     name: 'Getting Started',
        //     isDisable: true,
        // },
        // {
        //     name: 'Announcements',
        //     isDisable: true,
        //     no: '1',
        // },
        // {
        //     name: 'Recent Updates',
        //     isDisable: true,
        // },
        // {
        //     name: 'Quick Links',
        //     isDisable: true,
        // },
    ];

    const cardSvg = (
        <svg height="21" width="20" fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1103_751)">
                <path
                    d="M8.33331 9.6138H2.2222C1.92751 9.6138 1.64489 9.49673 1.43652 9.28836C1.22815 9.07999 1.11108 8.79737 1.11108 8.50269V4.6138C1.11108 4.31911 1.22815 4.0365 1.43652 3.82812C1.64489 3.61975 1.92751 3.50269 2.2222 3.50269H8.33331C8.62799 3.50269 8.91061 3.61975 9.11898 3.82812C9.32735 4.0365 9.44442 4.31911 9.44442 4.6138V8.50269C9.44442 8.79737 9.32735 9.07999 9.11898 9.28836C8.91061 9.49673 8.62799 9.6138 8.33331 9.6138ZM2.2222 4.6138V8.50269H8.33331V4.6138H2.2222Z"
                    fill="currentColor"
                />
                <path
                    d="M17.7778 9.6138H11.6667C11.372 9.6138 11.0894 9.49673 10.881 9.28836C10.6726 9.07999 10.5555 8.79737 10.5555 8.50269V4.6138C10.5555 4.31911 10.6726 4.0365 10.881 3.82812C11.0894 3.61975 11.372 3.50269 11.6667 3.50269H17.7778C18.0724 3.50269 18.3551 3.61975 18.5634 3.82812C18.7718 4.0365 18.8889 4.31911 18.8889 4.6138V8.50269C18.8889 8.79737 18.7718 9.07999 18.5634 9.28836C18.3551 9.49673 18.0724 9.6138 17.7778 9.6138ZM11.6667 4.6138V8.50269H17.7778V4.6138H11.6667Z"
                    fill="currentColor"
                />
                <path
                    d="M8.33331 16.836H2.2222C1.92751 16.836 1.64489 16.7189 1.43652 16.5105C1.22815 16.3022 1.11108 16.0195 1.11108 15.7249V11.836C1.11108 11.5413 1.22815 11.2587 1.43652 11.0503C1.64489 10.8419 1.92751 10.7249 2.2222 10.7249H8.33331C8.62799 10.7249 8.91061 10.8419 9.11898 11.0503C9.32735 11.2587 9.44442 11.5413 9.44442 11.836V15.7249C9.44442 16.0195 9.32735 16.3022 9.11898 16.5105C8.91061 16.7189 8.62799 16.836 8.33331 16.836ZM2.2222 11.836V15.7249H8.33331V11.836H2.2222Z"
                    fill="currentColor"
                />
                <path
                    d="M17.7778 16.836H11.6667C11.372 16.836 11.0894 16.7189 10.881 16.5105C10.6726 16.3022 10.5555 16.0195 10.5555 15.7249V11.836C10.5555 11.5413 10.6726 11.2587 10.881 11.0503C11.0894 10.8419 11.372 10.7249 11.6667 10.7249H17.7778C18.0724 10.7249 18.3551 10.8419 18.5634 11.0503C18.7718 11.2587 18.8889 11.5413 18.8889 11.836V15.7249C18.8889 16.0195 18.7718 16.3022 18.5634 16.5105C18.3551 16.7189 18.0724 16.836 17.7778 16.836ZM11.6667 11.836V15.7249H17.7778V11.836H11.6667Z"
                    fill="currentColor"
                />
            </g>
            <defs>
                <clipPath id="clip0_1103_751">
                    <rect height="20" width="20" fill="white" transform="translate(0 0.169312)" />
                </clipPath>
            </defs>
        </svg>
    );

    return (
        <div className=' px-5 py-5'>
            <HomeHead user={user} />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 md:flex-nowrap">
                <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex md:w-[70%]">
                    {tabData.map((item, i) => (
                        <li key={i} className="inline-block">
                            <button
                                disabled={item?.isDisable}
                                onClick={() => toggleTabs(item.name)}
                                className={`flex gap-2 border-b border-transparent p-4 hover:border-primary hover:text-primary ${tabs === item.name ? '!border-primary text-primary' : ''} ${
                                    item?.isDisable ? 'cursor-not-allowed' : 'cursor-pointer'
                                } `}
                            >
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
                {/* <div className="flex items-end justify-end md:w-[30%]">
                    <button className="btn btn-outline-primary gap-2 whitespace-nowrap">{cardSvg} Manage Cards</button>
                </div> */}
            </div>
            <div className="mt-5">{tabs === 'Overview' && <ComponentsDashboardSales />}</div>
            {/* <div className="mt-5">{tabs === 'Overview' && <ComponentsDashboardAnalytics />}</div> */}
        </div>
    );
}
