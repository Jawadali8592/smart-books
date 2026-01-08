import React from 'react';
import { settings } from './SVG';

export default function SIDEBAR2() {
    const catageory = [
        {
            name: 'Business Overview',
            link: '#',
            id: '1',
        },
        {
            name: 'Sales',
            link: '#',
            id: '2',
        },
        {
            name: 'Receivables',
            link: '#',
            id: '3',
        },
        {
            name: 'Payment Received',
            link: '#',
            id: '4',
        },
        {
            name: 'Recurring Invoice',
            link: '#',
            id: '5',
        },
        {
            name: 'Payables',
            link: '#',
            id: '6',
        },
        {
            name: 'Purchases & Expenses',
            link: '#',
            id: '7',
        },
        {
            name: 'Tax',
            link: '#',
            id: '8',
        },
        {
            name: 'Banking',
            link: '#',
            id: '9',
        },
        {
            name: 'Accountant',
            link: '#',
            id: '10',
        },
        {
            name: 'Currency',
            link: '#',
            id: '11',
        },
        {
            name: 'Activity',
            link: '#',
            id: '12',
        },
        {
            name: 'Automation',
            link: '#',
            id: '13',
        },
    ];

    return (
        <div>
            <div className="p-6">
                <h4 className="text-[14px] font-semibold">
                    <span className="text-primary">Books</span> / Reports
                </h4>

                <div className="flex gap-3">
                    <div className="sticky top-20  mt-[16px] h-fit w-full max-w-[250px] bg-white shadow-signshadow ">
                        <div className="pt-[16px]">
                            <div className="mx-auto w-full max-w-[200px] rounded-[6px]  border bg-[#4361EE] p-2 text-center text-white shadow-buttonshadow">
                                <button>Scheduled Reports</button>
                            </div>

                            <div className="p-9  ">
                                <button className="w-full   p-2 text-[14px] font-medium text-primary">Favourites</button>

                                <h2 className="mt-[17px]  p-2 text-[14px] font-medium text-[#888EA8]">Report Category</h2>

                                {catageory.map((item, index) => (
                                    <div className={`mt-6 flex flex-col p-2 text-[14px] font-semibold `} key={index}>
                                        <h3>{item.name}</h3>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 p-8 text-[14px] font-semibold">{settings}Sales Settings</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
