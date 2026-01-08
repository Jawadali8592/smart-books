'use client';
import React, { useState } from 'react';
import IconUploader from './IconUploader';
import LogoUploader from './LogoUploader';
import Brandcolor from './Brandcolor';
import AccentColor from './AccentColor';
import Appearance from './Appearance';

export default function Branding() {
    const [triggered, setTriggerd] = useState(0);
    const homeTabs = [
        {
            name: 'Email receipts',
            label: 'email-receipts',
        },
        {
            name: 'Checkout & Payment Links',
            label: 'payment',
        },
        {
            name: 'Customer portal',
            label: 'customer-portal',
        },
        {
            name: 'Invoice',
            label: 'invoice',
        },
    ];

    return (
        <div className="">
            <div className=" flex flex-wrap 2xl:flex-nowrap ">
                <div className="h-[630px] w-[340px] bg-white p-3 shadow-md dark:bg-black">
                    <h2 className="mt-2 text-[14px] font-bold dark:text-dark-light">Brand Elements</h2>

                    <p className="mt-2 text-[14px] dark:text-dark-light">Set your default brand elements.</p>

                    <IconUploader />
                    {/* <LogoUploader /> */}
                    <Brandcolor />

                    <AccentColor />
                    <Appearance />
                </div>

                {/* Main Content */}
                {/* <div className=" w-full">
                    <div className="overflow-x-auto">
                   
                        <div className="mt-10 flex w-[700px] min-w-[500px] items-center justify-center gap-5 border-b py-2">
                            {homeTabs?.map((items, index) => {
                                return (
                                    <div key={index} onClick={() => setTriggerd(index)} className="cursor-pointer">
                                        <span className={`text-md px-3 py-2 font-semibold transition-all duration-300 ${triggered === index ? 'border-b border-b-[#4361EE] text-[#4361EE]' : ''}`}>
                                            {items.name}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    );
}
