'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import React, { useState } from 'react';
import ActivityContent from './ActivityContent';

export default function ActivityFeedMain() {
    const [toggleTabs, setToggleTabs] = useState('activityFeed');

    const tab = [
        {
            name: 'Activity Feed',
            link: 'activityFeed',
        },
        {
            name: 'Notes',
            link: 'notes',
            isdisable: true,
        },
        {
            name: 'Emails',
            link: 'emails',
            isdisable: true,
        },
        {
            name: 'Calls',
            link: 'calls',
            isdisable: true,
        },
        {
            name: 'Tasks',
            link: 'tasks',
            isdisable: true,
        },
        {
            name: 'Meetings',
            link: 'meetings',
            isdisable: true,
        },
        {
            name: 'Timeline',
            link: 'timeline',
            isdisable: true,
        },
    ];
    return (
        <div>
            <div className="flex w-full items-center justify-between gap-4">
                <div className="relative">
                    <input
                        type="text"
                        className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                        placeholder="Search activities"
                    />
                    <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                        <IconSearch className="mx-auto" />
                    </button>
                    <button type="button" className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:right-2 rtl:left-2">
                        <IconXCircle />
                    </button>
                </div>
                <button type="button" className="btn btn-outline-primary gap-3">
                    <span>Collapse all</span>
                    <IconCaretDown />
                </button>
            </div>
            <div className="mt-4">
                <ul className="mb-5 overflow-y-auto whitespace-nowrap border-b border-[#ebedf2] font-semibold dark:border-[#191e3a] sm:flex">
                    {tab.map((item, i) => (
                        <li className="inline-block" key={i}>
                            <button
                                disabled={item?.isdisable}
                                onClick={() => {
                                    setToggleTabs(item.link);
                                }}
                                className={`flex gap-2 border-b border-transparent p-4  hover:text-primary ${toggleTabs === item.link ? '!border-primary text-primary' : ''} ${
                                    item?.isdisable ? 'cursor-not-allowed !text-[#888EA8]' : 'hover:border-primary'
                                }`}
                            >
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mt-4 md:mt-8">{toggleTabs === 'activityFeed' && <ActivityContent />}</div>
        </div>
    );
}
