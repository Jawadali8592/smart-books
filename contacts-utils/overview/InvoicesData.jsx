import Link from 'next/link';
import React from 'react';
import MsgSvg from '../svgs/MsgSvg';

export const data = [
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Invoice updated',
        name: 'Invoice INV-000005 emailed',
        by: 'rajoka ',
        link: '#',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Invoice added',
        name: 'Invoice INV-000005 of amount £250.00 created',
        by: 'rajoka ',
        link: '#',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Invoice added',
        name: 'Invoice INV-000005 of amount £250.00 created',
        by: 'rajoka ',
        link: '#',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Payments Received updated',
        name: 'nvoice payment details modified',
        by: 'rajoka ',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Contact updated',
        name: 'Contact updated',
        by: 'rajoka ',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Contact updated',
        name: 'Attachment settings has been modified',
        by: 'rajoka ',
    },
    {
        date: '09/04/2024',
        time: '01:26 PM',
        status: 'Contact updated',
        name: 'Attachment settings has been modified',
        by: 'rajoka ',
    },
];
export default function InvoicesData() {
    return (
        <div className="w-full overflow-y-auto rounded-md border">
            <div className="grid w-full max-w-[500px] grid-cols-8 items-center">
                {data.map((item, i) => (
                    <>
                        <div key={i} className="relative col-span-2 h-full bg-[#F1F2F3] p-3 text-center dark:bg-dark">
                            <p className="text-[10px] text-[#888EA8]">{item.date}</p>
                            <p className="text-[10px] text-[#888EA8]">{item.time}</p>
                            <div className="absolute -right-2.5 top-5 rounded-full border border-primary bg-[#F1F2F3] p-1">
                                <MsgSvg />
                            </div>
                        </div>
                        <div className="col-span-6 border-b p-2 pl-8">
                            <p className="text-[12px]  font-semibold">{item.status}</p>
                            <p className=" text-[12px] text-[#888EA8]">{item.name}</p>
                            <div className="flex items-center gap-1">
                                <p className=" text-[12px] text-[#888EA8]">by {item.by}</p>
                                {item?.link && (
                                    <Link href={item?.link ? item?.link : '#'} className="text-primary">
                                        View Details
                                    </Link>
                                )}
                            </div>
                        </div>
                    </>
                ))}
            </div>
        </div>
    );
}
