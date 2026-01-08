'use client';
import React, { useState } from 'react';
import JournalSvg from '../svg/JournalSvg';
import LogNoteSvg from '../svg/LogNoteSvg';
import ActivitySvg from '../svg/ActivitySvg';
import IconSearch from '@/components/icon/icon-search';
import PinSvg from '../svg/PinSvg';
import FollowingSvg from '../svg/FollowingSvg';
import PencileSvg from '../svg/PencileSvg';
import EmojisSvg from '../svg/EmojisSvg';
import ExpandSvg from '../svg/ExpandSvg';
import TypMessage from './TypMessage';

export default function TodoComponent() {
    const buttonData = [
        {
            text: 'Send message',
            svg: <JournalSvg />,
        },
        {
            text: 'Log note',
            svg: <LogNoteSvg />,
        },
        {
            text: 'Actions',
            svg: <ActivitySvg className={'h-3.5 w-3.5'} />,
        },
    ];
    const [tabs, setTabs] = useState('Send message');
    const [items, setItems] = useState([]);

    // 1) Helper to check if two dates fall on the same day (ignores time)
    function isSameDay(dateA, dateB) {
        return dateA.getFullYear() === dateB.getFullYear() && dateA.getMonth() === dateB.getMonth() && dateA.getDate() === dateB.getDate();
    }

    // 2) Helper to calculate "X days ago" if older than 24 hours
    function getRelativeOrTime(itemDate, itemTime) {
        const now = new Date();
        const old = new Date(itemDate);
        const diffMs = now - old;
        const oneDay = 24 * 60 * 60 * 1000;

        // If older than one day => "X days ago"
        if (diffMs > oneDay) {
            const days = Math.floor(diffMs / oneDay);
            return days === 1 ? '1 day ago' : `${days} days ago`;
        }

        // Otherwise, show the stored time (e.g. "3:14 PM")
        return itemTime;
    }

    // 3) Helper to display date: "Today" if same day, else actual date
    function getDateDisplay(itemDate) {
        const now = new Date();
        const old = new Date(itemDate);

        // If same day => "Today"
        if (isSameDay(old, now)) {
            return 'Today';
        }

        // Otherwise, show actual date string (MM/DD/YYYY) or your custom format
        return old.toLocaleDateString();
    }
    return (
        <div className="w-full rounded-md bg-white p-2 shadow-sm dark:bg-dark md:p-4">
            <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-between">
                <div className="flex items-center justify-center gap-2 overflow-x-auto md:justify-start">
                    {buttonData.map((item, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => {
                                setTabs(item.text);
                            }}
                            className={`border-b p-3 text-[12px] ${tabs === item.text ? 'border-primary text-primary' : 'border-white hover:border-primary hover:text-primary'}`}
                        >
                            <p>{item.text}</p>
                        </button>
                    ))}
                </div>
                <div className="flex items-center justify-center gap-4 text-white-dark md:justify-end">
                    <button>
                        <IconSearch />
                    </button>
                    <button>
                        <PinSvg />
                    </button>
                    <button className="btn btn-sm btn-outline-primary gap-1.5" type="button">
                        <FollowingSvg /> Following
                    </button>
                </div>
            </div>
            {tabs === 'Send message' && <TypMessage to={true} items={items} setItems={setItems} />}
            {tabs === 'Log note' && <TypMessage items={items} setItems={setItems} />}
            <div>
                <div className="mt-4">
                    <h4>All Items</h4>
                    <ul>
                        {items.filter((item) => isSameDay(new Date(item.date), new Date())).map((item, idx) => {
                            // Convert item.date (ISO) into a JS Date, then format
                            const dateString = getDateDisplay(item.date);
                            const timeOrDaysAgo = getRelativeOrTime(item.date, item.time);

                            return (
                                <li key={idx}>
                                    <strong>Text:</strong> {item.text} {item.isLog && <span>(Log)</span>}
                                    {item.isMsg && <span>(Message)</span>}
                                    <br />
                                    {/* We separate the date and time (or "days ago") */}
                                    <strong>Date:</strong> {dateString}
                                    {' | '}
                                    <strong>Time:</strong> {timeOrDaysAgo}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
}
