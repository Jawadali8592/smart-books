'use client';
import { clipIcon, three_dots_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React from 'react';

const ContactsSideBar = () => {
    return (
        <div className="">
            <div className="flex items-center justify-between p-2 mb-7">
                <h2 className="p-1 text-lg font-inter ">All Customers</h2>
                <div>
                    <button className="rounded-md bg-[#4361EE] px-4 py-2 text-white">New</button>
                </div>
            </div>

            {[1,1].map((v, index) => (
                <div key={index} className="flex items-center justify-between px-6 py-3 mb-3 border rounded-lg cursor-pointer border-slate-300">
                    <div className="flex items-start gap-4">
                        <input type="checkbox" name="" className="mt-2 border-none rounded-lg" id="" />
                        <span className="flex flex-col items-start gap-1 font-semibold text-md ">{ index === 1 ? "Naeem Sajjad" : "Sameer Adil"} {clipIcon}</span>
                    </div>

                    <span className="text-sm font-semibold ">{ index === 1 ? "Rs 400" : "Rs 50,000"}</span>
                </div>
            ))}
        </div>
    );
};

export default ContactsSideBar;
