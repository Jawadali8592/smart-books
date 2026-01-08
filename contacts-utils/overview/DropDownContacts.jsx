import React from 'react';

import { PlusIconSvg, PlusIconSvgWhite } from '@/components/GlobalSvg';

import { ChatExpandSvg, ChatExpandSvgwhite, MailbSvg, MailbSvgwhite, ShareSvg, ShareSvgwhite } from '@/components/apps/chat/ChatSvg';
import GlobalDropdown from '@/components/apps/chat/GlobalDropdown';

const userInfo = [
    {
        name: 'Owner',
        info: '+ Add',
    },
    {
        name: 'Source',
        info: 'Inbound message',
    },
    {
        name: 'Source ID',
        info: '-',
    },
    {
        name: 'Source URL',
        info: '-',
    },
    {
        name: 'Lead Stage',
        info: '+ Add',
    },
    {
        name: 'Lead Status',
        info: '+ Add',
    },
    {
        name: 'Create time',
        info: '2024-09-12 16:47:34',
    },
    {
        name: 'Last contact...',
        info: '2024-09-12 16:47:34',
    },
];

const companies = [
    {
        type: 'Primary',
        name: 'Secure Security GUARDS LTD',
        domain: '--',
        phone: '--',
    },
];

const conversations = [
    {
        to: 'Assigned to Tanveer Hussain',
        msg: 'Hi I need following 6 April 2023 to 5th April 24 self...',
        day: 'Latest message sent 4 days ago',
    },
    {
        to: 'Closed by Rabia.',
        msg: 'Hi Out of total shares of the company there ara 90...',
        day: 'Latest message sent 5 days ago',
    },
    {
        to: 'Unassigned conversation',
        msg: 'Hi Please reduce share of Sibtain from 60 percent to 7...',
        day: 'Latest message sent 5 days ago',
    },
];

export default function DropDownContacts() {
    return (
        <div className="overflow-y-auto">
            <div className="mx-auto ">
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">More user information</p>}>
                    <div className="mb-2 grid gap-2 px-3">
                        {userInfo?.map((info, i) => (
                            <div key={i} className="grid grid-cols-2 items-center gap-2">
                                <p className="">{info.name}</p>
                                <p>{info.info}</p>
                            </div>
                        ))}
                        <button type="button" className="block w-fit rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                            {' '}
                            <div className="cursor-pointer dark:hidden">{PlusIconSvg}</div>
                            <div className="hidden cursor-pointer dark:block">{PlusIconSvgWhite}</div>
                        </button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Assignee</p>}>
                    <p className="mb-1 px-2 text-[12px]">Agent</p>
                    <GlobalDropdown
                        button={
                            <div className="flex items-center gap-2">
                                <img src={`/books/assets/images/sirmehmood.webp`} className="h-9 w-9 rounded-full object-cover" alt="" />
                                <div>
                                    <p className="text-[12px]">Mehmood Rajoka</p>
                                    <p className="text-[12px] text-[#888EA8]">rrhq7@outlook.com</p>
                                </div>
                            </div>
                        }
                        className={`my-1 flex items-center justify-between rounded-md border bg-[#888EA812] p-2`}
                    />
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Tags</p>}>
                    <div className="mb-2 grid gap-2 px-3">
                        <button type="button" className="block w-fit rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60">
                            <div className="cursor-pointer dark:hidden">{PlusIconSvg}</div>
                            <div className="hidden cursor-pointer dark:block">{PlusIconSvgWhite}</div>
                        </button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown
                    button={
                        <div className="flex items-center">
                            <div className="rotate-90">
                                {' '}
                                <div className="dark:hidden">{ChatExpandSvg}</div>
                                <div className="hidden dark:block">{ChatExpandSvgwhite}</div>
                            </div>
                            <p className="font-semibold">Companies ({companies.length})</p>
                        </div>
                    }
                    className={`my-1 flex cursor-pointer items-center justify-between rounded-md border py-3 pr-3`}
                >
                    <div className="grid gap-2 p-2 ">
                        {companies.map((comp, i) => (
                            <div key={i} className="rounded-md bg-[#17406012] p-4 px-5">
                                <button className="w-fit rounded-md bg-[#174060] p-2.5 font-bold text-white">{comp.type}</button>
                                <p className="mt-2 font-bold text-[#174060] dark:text-white">{comp.name}</p>
                                <p className="mt-2 font-bold text-[#888EA8] dark:text-white">Domain: {comp.domain}</p>
                                <p className="mt-2 font-bold text-[#888EA8] dark:text-white">Phone: {comp.phone}</p>
                            </div>
                        ))}
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white"> View associated companies</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown
                    className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`}
                    button={<p className="font-semibold">Other conversations ({conversations.length})</p>}
                >
                    <div className="grid gap-2 p-2 ">
                        {conversations.map((con, i) => (
                            <div key={i} className="rounded-md bg-[#17406012] p-4 px-5 text-[#174060]">
                                <p className="mt-2 flex items-center gap-2   dark:text-white">
                                    {' '}
                                    <div>
                                        <div className="dark:hidden">{MailbSvg}</div>
                                        <div className="hidden dark:block">{MailbSvgwhite}</div>
                                    </div>
                                    {con.to}
                                </p>
                                <p className="mt-2 flex items-center gap-2 font-bold  dark:text-white">
                                    {con.msg}

                                    <div>
                                        <div className="dark:hidden">{ShareSvg}</div>
                                        <div className="hidden dark:block">{ShareSvgwhite}</div>
                                    </div>
                                </p>
                                <p className="mt-2   dark:text-white">{con.day}</p>
                            </div>
                        ))}
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Ticket</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">Create a ticket from this conversation</p>
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a ticket</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Deals</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">Use deals to track all your revenue opportunities</p>
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a deals</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Contact (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the people associated with this record.</p>
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Create a Contact</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Subscriptions (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">Automate subscription management and recurring billing from this record.</p>
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Setup payments</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Payments (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">
                            Track payments associated with this record. A payment is created when a customer pays or a recurring payment is processed through Expedius.
                        </p>
                        <button className="my-2 w-fit rounded-md bg-[#21649C] p-2.5 text-[12px] font-bold text-white">Setup payments</button>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Orders (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Orders associated with this record.</p>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Carts (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Carts associated with this record.</p>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Services (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Services associated with this record.</p>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Courses (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Cources associated with this record.</p>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Listings (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Listing associated with this record.</p>
                    </div>
                </GlobalDropdown>
                <GlobalDropdown className={`my-1 flex cursor-pointer items-center justify-between rounded-md border px-2 py-2`} button={<p className="font-semibold">Appointments (0)</p>}>
                    <div className="grid gap-2 p-2 ">
                        <p className="text-[#174060] dark:text-white">See the Appointments associated with this record.</p>
                    </div>
                </GlobalDropdown>
            </div>
        </div>
    );
}
