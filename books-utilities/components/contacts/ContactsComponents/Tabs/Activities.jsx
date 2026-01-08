'use client';
import { downArrowGray, downArrowIconWhite, greenCircle, share_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import IconSearch from '@/components/icon/icon-search';
import IconXCircle from '@/components/icon/icon-x-circle';
import React, { useState } from 'react';

const Activities = () => {
    const [CurrentState, setCurrentState] = useState(0);
    const tabsArray = ['Activity', 'Notes', 'Emails', 'Calls', 'Tasks', 'Meetings'];
    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3 sm:ltr:mr-auto sm:rtl:ml-auto">
                    <div>
                        {/* <form
                                    className={`${search && '!block'} absolute inset-x-0 top-1/2 z-10 mx-4 hidden -translate-y-1/2 sm:relative sm:top-0 sm:mx-0 sm:block sm:translate-y-0`}
                                    onSubmit={() => setSearch(false)}
                                > */}
                        <div className="relative">
                            <input
                                type="text"
                                className="w-full bg-gray-100 peer form-input placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                placeholder="Search..."
                            />
                            <button type="button" className="absolute right-0 appearance-none h-9 w-9 peer-focus:text-primary ">
                                <IconSearch className="mx-auto" />
                            </button>
                        </div>
                        {/* </form> */}
                        <button
                            type="button"
                            // onClick={() => setSearch(!search)}
                            className="p-2 rounded-full search_btn bg-white-light/40 hover:bg-white-light/90 dark:bg-dark/40 dark:hover:bg-dark/60 sm:hidden"
                        >
                            <IconSearch className="mx-auto h-4.5 w-4.5 dark:text-[#d0d2d6]" />
                        </button>
                    </div>
                </div>

                <div>
                    <button className="flex items-center gap-2 px-3 py-2 text-white rounded-lg btn btn-clr">
                        Collapse all <span>{downArrowIconWhite}</span>
                    </button>
                </div>
            </div>

            <div className="mb-5 flex items-center gap-4 rounded-lg bg-[#F1F2F3] px-4 py-2">
                {tabsArray.map((value, index) => (
                    <div key={index} className={`cursor-pointer rounded-lg   transition-all duration-300 ${CurrentState === index ? '' : ''}`} onClick={() => setCurrentState(index)}>
                        <span className={`text-md font-bold ${CurrentState === index && 'text-[#4361ee]'}`}>{value}</span>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-10 mb-5">
                Filter by:
                <span className="flex cursor-pointer items-center gap-1 text-sm font-bold text-[#4361EE]">
                    Filter activity (21/29)
                    <span>{downArrowGray}</span>
                </span>
                <span className="flex cursor-pointer items-center gap-1 text-sm font-bold text-[#4361EE]">
                    All users <span>{downArrowGray}</span>
                </span>
            </div>

            <div>
                <h3 className="mb-3 font-bold text-md">September 2024</h3>

                <div className="px-6 py-4 mb-3 border rounded-lg border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-black">Email tracking</span>
                        <span className="rounded-sm bg-[#F1F2F3] px-2 py-1 text-sm">Hide</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">rajoka@live.com opened INCORPORATION CERTIFICATE</span>
                        <span className="text-xs text-slate-500">4 Sep 2024 at 10:47 GMT+1</span>
                    </div>
                </div>
                <div className="px-6 py-4 mb-3 border rounded-lg border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-black">Email - INCORPORATION CERTIFICATE from Adnan Riaz</span>
                        <span className="text-xs text-slate-500">4 Sep 2024 at 10:47 GMT+1</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                            <span>{greenCircle}</span>
                            <span className="text-xs text-slate-500">Opens:1</span>
                        </div>
                        <div>
                            <span className="text-xs text-slate-500">Clicks:0</span>
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="block mb-4 text-xs text-slate-500">to rajoka@live.com</span>
                        <span className="text-xs text-[#4361EE]">Dear Sir,</span>
                        <p className="text-xs text-slate-500">Your company has been formed. Please find attached your incorporation certificate.</p>
                    </div>
                </div>

                <div className="px-6 py-4 mb-3 border rounded-lg border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-black">Lifecycle change</span>
                        <span className="text-xs text-slate-500">4 Sep 2024 at 10:47 GMT+1</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-500">Adnan Riaz updated the lifecycle stage for this contract to Lead.</span>
                        <span className="flex cursor-pointer items-center text-xs font-bold text-[#4361ee]">
                            View details<span className=" fill-[#4361ee]">{share_svg}</span>
                        </span>
                    </div>
                </div>
                <p className="mt-2 font-bold text-md text-slate-600">Total Income ( Last 6 Months ) - £260.00</p>
            </div>
        </div>
    );
};

export default Activities;
