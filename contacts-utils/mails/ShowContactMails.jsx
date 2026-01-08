'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import Image from 'next/image';
import React, { useState } from 'react';

export const mails = [
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
    {
        img: '/books/assets/images/sirmehmood.webp',
        to: 'rajoka@live.com',
        text: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
        date: '09/04/2024 01:26 PM',
    },
];

export default function ShowContactMails() {
    const [show, setShow] = useState(true);
    return (
        <div className="overflow-y-auto">
            <div className="min-w-[800px]">
                <div className="flex w-full items-center justify-between gap-4 rounded-t-md bg-[#FAFAFA] p-2 dark:bg-black-dark-light md:px-4">
                    <div
                        onClick={() => {
                            setShow(!show);
                        }}
                        className="flex cursor-pointer items-center gap-2"
                    >
                        <p className="font-bold text-primary">System Mails</p>
                        <IconCaretDown className={`h-3 w-3 ${show ? 'rotate-180' : ''} transition-all delay-200`} />
                    </div>
                    <div className="flex items-center gap-2">
                        <p className="font-bold text-primary">Link Email account</p>
                        <IconCaretDown className="h-3 w-3" />
                    </div>
                </div>
                <div className={`${show ? 'max-h-full' : 'max-h-0 overflow-hidden'} transition-all delay-200`}>
                    {mails.map((item, i) => (
                        <div key={i} className="flex w-full items-end justify-between gap-4 rounded-md border-b p-2 hover:bg-primary hover:bg-opacity-10 md:p-4">
                            <div className="flex items-center gap-3">
                                <div>
                                    <Image src={item.img} alt="DP" width={32} height={32} className="rounded-full object-contain" />
                                </div>
                                <div>
                                    <p className="text-primary">To {item.to}</p>
                                    <p className="text-white-dark">{item.text}</p>
                                </div>
                            </div>
                            <p className="text-white-dark">{item.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
