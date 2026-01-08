import IconCaretDown from '@/components/icon/icon-caret-down';
// import GoToProfile from '@/sync-utils/svg/GoToProfile';
import Link from 'next/link';
import React from 'react';

export default function ActivityContent() {
    return (
        <div>
            <div className="flex flex-wrap items-center gap-4 text-[12px]">
                <p className=" text-white-dark">Filter by:</p>
                <div className="flex items-center gap-2">
                    <p className="font-bold text-primary">Filter activity (21/29)</p>
                    <IconCaretDown className="h-3 w-3" />
                </div>
                <div className="flex items-center gap-2">
                    <p className="font-bold text-primary">All users</p>
                    <IconCaretDown className="h-3 w-3" />
                </div>
            </div>
            <div className="mt-4 md:mt-6">
                <p className="text-[#333333] dark:text-white-light">September 2024</p>
                <div className="mt-4 grid grid-cols-1 gap-4">
                    <div className="flex items-center justify-between rounded-md border p-2 md:p-4">
                        <div>
                            <p className="font-bold text-primary">Email tracking</p>
                            <p className="mt-2 text-[12px] text-white-dark">rajoka@live.com opened INCORPORATION CERTIFICATE</p>
                        </div>
                        <div className="hidden flex-col items-end justify-end gap-2 lg:flex">
                            <button type="button" className=" rounded-md bg-primary bg-opacity-10 px-2 py-0.5 font-bold text-primary">
                                Hide
                            </button>
                            <p className="mt-2 text-[12px] text-white-dark">4 Sep 2024 at 10:47 GMT+1</p>
                        </div>
                    </div>
                    <div className="flex items-start justify-between rounded-md border p-2 md:p-4">
                        <div>
                            <p className="font-bold">
                                Email - INCORPORATION CERTIFICATE <span className="font-normal">from Adnan Riaz</span>
                            </p>
                            <p className="text-[12px] text-white-dark">to rajoka@live.com</p>
                            <div className="mt-2 flex items-center gap-3">
                                <div className="rounded-full bg-success p-1" />
                                <p className=" text-[12px] text-white-dark">Opens: 1</p>
                                <p className=" text-[12px] text-white-dark">Clicks: 0</p>
                            </div>
                            <div className="mt-2 text-[12px] text-white-dark">
                                <p className="font-bold text-primary">Dear Sir,</p>
                                <p>Your company has been formed. Please find attached your incorporation certificate.</p>
                                <p>Kind Regards,</p>
                            </div>
                        </div>
                        <div className="hidden flex-col items-start justify-start gap-2 lg:flex">
                            <p className="text-[12px] text-white-dark">4 Sep 2024 at 10:47 GMT+1</p>
                        </div>
                    </div>
                    <div className="flex items-start justify-between rounded-md border p-2 md:p-4">
                        <div>
                            <p className="font-bold">Lifecycle changes</p>
                            <p className="text-[12px] text-white-dark">
                                <span className="font-bold text-primary">Adnan Riaz</span> updated the lifecycle stage for this contract to Lead.{' '}
                                <Link href={'#'} className="  font-bold text-primary">
                                    {/* View details <GoToProfile className="inline-flex" /> */}
                                </Link>
                            </p>
                        </div>
                        <div className="hidden flex-col items-start justify-start gap-2 lg:flex">
                            <p className="text-[12px] text-white-dark">4 Sep 2024 at 10:47 GMT+1</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-8 rounded-md border p-2 md:p-4">
                        <p className="text-[12px] text-white-dark">This contact was created from offline Sources from Conversations</p>
                        <div className="hidden flex-col items-start justify-start gap-2 lg:flex">
                            <p className="text-[12px] text-white-dark">4 Sep 2024 at 10:47 GMT+1</p>
                        </div>
                    </div>
                    <p className="text-white-dark">
                        Total Income ( Last 6 Months ) <span className="font-bold">- £260.00</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
