import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import Image from 'next/image';
import React from 'react';

const Invoice_profile_side = ({ invoice }) => {
    let customer = {};
    customer = invoice?.contact || {};
    let invoice_data = JSON.parse(invoice?.invoice_data) || {};
    return (
        <div className='mt-5'>
            <div className="flex justify-between flex-wrap md:flex-nowrap">
                {/* details */}
                <div className="mx-auto w-full rounded-md  p-4">
                    {/* Start Date */}
                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="text-[14px] font-[500] text-white-dark">Started :</span>
                        <span className="font-bold">{convert_date(invoice?.start_date || null) || ''}</span>
                    </div>

                    {/* End Date */}
                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="font-[500] text-white-dark">End Date:</span>
                        <span className="font-bold">{convert_date(invoice?.end_date || null) || ''}</span>
                    </div>

                    {/* Profile Status */}

                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="font-[500] text-white-dark">Profile Status:</span>
                        <span className=" font-[700] capitalize text-orange-600">{invoice?.status || ''}</span>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="font-[500] text-white-dark">Currency</span>
                        <span className="font-bold">{invoice?.organization?.base_currency || ''}</span>
                    </div>
                </div>

                {/* details */}
                <div className="mx-auto w-full rounded-md  p-4">
                    {/* Payment Terms */}
                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="font-[500] text-white-dark">Payment Terms:</span>
                        <span className="font-bold">
                            {invoice_data?.terms
                                ?.split('_')
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(' ') || ''}
                        </span>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-5">
                        <span className="text-white-dark">Payment methods</span>
                        <div className="flex gap-[14px]">
                            <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_4788_2320)">
                                    <path
                                        d="M11.1524 2.58467L18.6524 5.58464C18.9441 5.70131 19.1774 6.05131 19.1774 6.35964V9.12634C19.1774 9.58468 18.8024 9.95968 18.3441 9.95968H3.34408C2.88574 9.95968 2.51074 9.58468 2.51074 9.12634V6.35964C2.51074 6.05131 2.74408 5.70131 3.03574 5.58464L10.5357 2.58467C10.7024 2.518 10.9857 2.518 11.1524 2.58467Z"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeMiterlimit="10"
                                    />
                                    <path
                                        d="M19.1774 19.1263H2.51074V16.6263C2.51074 16.168 2.88574 15.793 3.34408 15.793H18.3441C18.8024 15.793 19.1774 16.168 19.1774 16.6263V19.1263Z"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeMiterlimit="10"
                                    />
                                    <path d="M4.17773 15.793V9.95972" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path d="M7.51074 15.793V9.95972" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path d="M10.8442 15.793V9.95972" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path d="M14.1777 15.793V9.95972" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path d="M17.5107 15.793V9.95972" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path d="M1.67773 19.1262H20.0111" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                                    <path
                                        d="M10.8442 7.87622C11.5346 7.87622 12.0942 7.31658 12.0942 6.62622C12.0942 5.93586 11.5346 5.37622 10.8442 5.37622C10.1539 5.37622 9.59424 5.93586 9.59424 6.62622C9.59424 7.31658 10.1539 7.87622 10.8442 7.87622Z"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeMiterlimit="10"
                                    />
                                </g>
                                <defs>
                                    <clipPath id="clip0_4788_2320">
                                        <rect height="20" width="20" fill="white" transform="translate(0.844238 0.792969)" />
                                    </clipPath>
                                </defs>
                            </svg>

                            <svg height="25" width="24" fill="none" viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M2.00635 12.793C2.00635 9.02173 2.00635 7.13612 3.17792 5.96454C4.3495 4.79297 6.23511 4.79297 10.0063 4.79297H14.0063C17.7775 4.79297 19.6632 4.79297 20.8347 5.96454C22.0063 7.13612 22.0063 9.02173 22.0063 12.793C22.0063 16.5642 22.0063 18.4499 20.8347 19.6214C19.6632 20.793 17.7775 20.793 14.0063 20.793H10.0063C6.23511 20.793 4.3495 20.793 3.17792 19.6214C2.00635 18.4499 2.00635 16.5642 2.00635 12.793Z"
                                    stroke="currentColor"
                                />
                                <path d="M10.0063 16.793H6.00635" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                                <path d="M14.0063 16.793H12.5063" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                                <path d="M2.00635 10.793H22.0063" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>

                    {/* Remaining Billing Cycle */}
                    <div className="mb-6 grid grid-cols-2 gap-5">
                        <span className="text-white-dark">Cycles:</span>
                        <span className="font-semibold">{invoice?.cycles || ''}</span>
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-5 text-[14px]">
                        <span className="font-[500] text-white-dark">Recurring Rules:</span>
                        <span className="font-bold">
                            {invoice?.ends_rule
                                ?.split(' ')
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(' ') || ''}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Invoice_profile_side;
