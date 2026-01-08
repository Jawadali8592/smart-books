'use client';
import React, { useState } from 'react';
import StarSvg from '../icon/StarSvg';
import Link from 'next/link';

export const recent = (
    <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_2526_9184)">
            <path
                d="M5.17962 2.95552L5.04105 3.13123C5.10105 2.91694 5.14533 2.74837 5.17533 2.62123L5.30962 2.0498C5.44676 1.63552 5.35819 1.38837 4.94533 1.2498C4.6339 1.19694 4.35962 1.24266 4.22248 1.51837L3.56248 4.30123C3.47105 4.6298 3.43962 4.87552 3.85247 5.01409L6.43962 5.67123C6.8539 5.80837 7.14962 5.63409 7.26819 5.29123C7.3839 4.94694 7.13105 4.60837 6.82248 4.54552L5.72676 4.26266C5.82819 4.1898 5.82105 4.14552 5.96533 4.03123C7.60533 2.74552 9.02533 2.04837 10.8153 2.04837C14.9439 2.04837 18.5653 5.76552 18.5653 9.89409C18.5653 14.0241 14.9439 17.6698 10.8153 17.6698C6.68676 17.6698 3.06533 14.0241 3.06533 9.89409C3.06533 9.48123 2.7939 9.15123 2.37962 9.15123C1.96676 9.15123 1.71533 9.48123 1.71533 9.89409C1.71533 14.8512 5.85962 19.0312 10.8153 19.0312C15.7696 19.0312 19.9496 14.8384 19.9496 9.88266C19.9496 4.92694 15.9925 0.76123 10.8325 0.76123C8.7435 0.776682 6.73254 1.55677 5.17962 2.95409V2.95552ZM9.72962 6.97123V11.3155C9.72962 11.7298 10.0053 12.0041 10.4182 12.0041H13.5439C13.9582 12.0041 14.2153 11.7284 14.2153 11.3155C14.2153 10.9027 13.9582 10.7098 13.5439 10.7098H11.0725V6.97266C11.0725 6.5598 10.8382 6.27694 10.4239 6.27694C10.011 6.27694 9.73105 6.5598 9.73105 6.97266L9.72962 6.97123Z"
                fill="white"
            />
        </g>
        <defs>
            <clipPath id="clip0_2526_9184">
                <rect height="20" width="20" fill="white" transform="translate(0.543945 0.541016)" />
            </clipPath>
        </defs>
    </svg>
);

export const data = [
    {
        logo: '/console-logos/smartbooks.png',
        desc: 'Revolutionize your accounting with Bryxo SmartBooks.',
        url: '/books',
    },

    {
        logo: '/console-logos/pm.png',
        desc: 'Automate your administration with practice management.',
        url: '',
    },
    {
        logo: '/console-logos/connect.png',
        desc: 'Comprehensive VoIP phone system for enterprise & small business. ',
        url: '',
    },
    {
        logo: '/console-logos/on.png',
        desc: 'Automate your administration with practice management.',
        url: '',
    },
];
export default function HomeQuickAccess() {
    const [activity, SetActivity] = useState(false);
    return (
        <div className="mt-10">
            <h2 className="text-[20px] font-semibold md:text-[24px]">Quick access</h2>
            <div className="mt-6 rounded-md border border-[#ebedf2] bg-white p-1 py-5 dark:border-[#191e3a] dark:bg-black md:p-4">
                <div className="flex flex-wrap items-center justify-center gap-4 xs:flex-nowrap md:justify-start lg:gap-6">
                    <button
                        type="button"
                        onClick={() => {
                            SetActivity(!activity);
                        }}
                        className="btn btn-primary gap-3"
                    >
                        {recent}
                        <p>Recently opened</p>
                    </button>
                    <button type="button" className="btn btn-sm gap-3 shadow-none">
                        <StarSvg />
                        <p>Favorites</p>
                    </button>
                </div>
                {activity ? (
                    <div className="mt-8 grid grid-cols-1 justify-center gap-10 md:grid-cols-3 lg:grid-cols-4">
                        {data.map((value, index) => (
                            <div key={index}>
                                <Link className="block w-full" href={value.url}>
                                    <div className="cursor-pointer rounded-2xl border border-slate-200 px-6 py-3 shadow-sm hover:border-[#4361EE]">
                                        <div>
                                            <img src={value.logo} className="mb-3" alt="" />
                                        </div>
                                        <p>{value.desc}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-10 text-center md:py-24">
                        <h2 className="text-[20px] font-semibold md:text-[24px]">No recent items</h2>
                        <p className="mt-3 text-[14px] font-semibold md:text-[18px]">Create something or upload an item.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
