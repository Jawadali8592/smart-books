'use client';
import React, { useState } from 'react';
import MailBoxes from './MailBoxes';
import Access from './Access';

export default function MailBoxAndAcces({setIsOpen, IsOpen}) {
    const [tab, setTab] = useState(1);
    return (
        <div className="mb-5 lg:mb-10">
            <div className="mt-5 rounded-md bg-white shadow-sm dark:bg-black">
                <div className="mb-4 flex items-center border-b border-b-slate-300 dark:bg-black">
                    <span
                        onClick={() => {
                            setTab(1);
                        }}
                        className={`block w-fit cursor-pointer border-b  px-6 py-3 font-medium ${tab === 1 ? 'border-primary text-primary' : 'hover:border-primary hover:text-primary'}`}
                    >
                        Mailboxes
                    </span>
                    <span
                        onClick={() => {
                            setTab(2);
                        }}
                        className={`block w-fit cursor-pointer border-b  px-6 py-3 font-medium ${tab === 2 ? 'border-primary text-primary' : 'hover:border-primary hover:text-primary'}`}
                    >
                        Access
                    </span>
                </div>
                <div className="p-4">
                    {tab === 1 && <MailBoxes  setIsOpen={setIsOpen} IsOpen={IsOpen} />}
                    {tab === 2 && <Access />}
                </div>
            </div>
        </div>
    );
}
