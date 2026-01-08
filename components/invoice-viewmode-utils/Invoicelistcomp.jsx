'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { crosss, elispe, exportt, importt, mailto, manage, mesageto, online, pref, refresh, resret, threedot, whitesv } from '@/books-utilities/components/global/SVGS/AllSvgs';
import AllInoicesheader from './View-invoice-Popup-comp/AllInoicesheader';
import Global_listing_table_sm from '@/books-utilities/components/global/global_custom_tables/Global_listing_table_sm';

export default function Invoicelistcomp() {
    const [selectedrows, setSelectedrows] = useState([]);
    const invoices = [
        {
            id: 1,
            name: 'Naeem Sajjad',
            amount: '£10.00',
            secondaryAmount: 'Rs 563.76',
            date: '06/24/2024',
            status: 'DRAFT',
            overdue: false,
        },
        {
            id: 2,
            name: 'Naeem Sajjad',
            amount: '£10.00',
            date: '06/24/2024',
            status: 'OVERDUE BY 9 DAYS',
            overdue: true,
            additionalLogos: true,
        },
        {
            id: 3,
            name: 'Naeem Sajjad',
            amount: '£10.00',
            secondaryAmount: 'Rs 563.76',
            date: '06/24/2024',
            status: 'DRAFT',
            overdue: false,
        },
    ];

    // const handleCheckboxChange = (id) => {
    //     if (selectedrows.includes(id)) {
    //         setSelectedrows(selectedrows.filter((item) => item !== id));
    //     } else {
    //         setSelectedrows([...selectedrows, id]);
    //     }
    // };

    return (
        <div>
            {/* {selectedrows.length > 0 ? (
                // Show this UI when selectedrows.length > 0
                <div className="mb-3 flex  items-start justify-between  p-2">
                    <div className="flex flex-wrap items-center gap-3">
                        <input type="checkbox" className="form-checkbox h-4 w-4 outline-primary" defaultChecked />
                        <div className="w-fit rounded-[6px] border px-1.5 py-[2px]">
                            <h2 className="mt-[2px] text-[12px]">Mark as Sent</h2>
                        </div>
                        <div className="rounded-[6px] border py-[2px]">{threedot}</div>

                        <h2 className="flex items-center gap-1 text-[12px]">
                            <span>{elispe}</span>
                            {selectedrows.length} Selected
                        </h2>
                    </div>
                    <button onClick={() => setSelectedrows([])} className="mt-2 text-[12px] text-primary">
                        {crosss}
                    </button>
                </div>
            ) : (
                <div className="mt-3">
                    <AllInoicesheader />
                </div>
            )} */}

            {/* Invoice List */}
            {/* {invoices.map((invoice) => {
                return (
                    <>
                        <Global_listing_table_sm obj={invoice}>
                            <div className="w-full">
                                <div className="flex flex-wrap items-center justify-between pb-1">
                                    <div
                                        className="flex items-center gap-1"
                                        onClick={(e) => e.stopPropagation()} // Prevent div click event when checkbox is clicked
                                    >
                                        <h2 className="text-[14px] font-bold">{invoice.name}</h2>
                                    </div>

                                    <div className="flex items-center gap-2 pl-7 pt-1">
                                        {invoice.secondaryAmount && <h3 className="bg-gray-100 text-[10px]">{invoice.secondaryAmount}</h3>}
                                        <h2 className="text-[14px] font-bold">{invoice.amount}</h2>
                                    </div>
                                </div>

                                <div className="mt-1 flex flex-wrap items-center justify-between ">
                                    <h2 className="text-[10px]">
                                        INV-000002 | <span className="text-[#837E86]">{invoice.date}</span>
                                    </h2>
                                    <h2 className={`text-[12px] ${invoice.overdue ? 'text-danger' : 'text-[#837E86]'}`}>{invoice.status}</h2>
                                </div>
                            </div>
                        </Global_listing_table_sm>
                    </>
                );
            })} */}
            listings
        </div>
    );
}
