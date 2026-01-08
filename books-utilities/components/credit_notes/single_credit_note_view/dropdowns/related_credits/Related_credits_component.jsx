'use client';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import React from 'react';
import Delete_related_credit from './Delete_related_credit';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import AnimateHeight from 'react-animate-height';
import { useState } from 'react';
const Related_credits_component = ({ credit_note }) => {
    const related_credits = credit_note?.creditapplications || [];

    if (related_credits?.length == 0) {
        return null;
    }

    const [active, setActive] = useState('1');
    const togglePara = (value) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    return (
        <>
            <div className="mb-5">
                <div className="space-y-2 font-semibold">
                    <div className="rounded-[6px] border border-[#E0E6ED] bg-white dark:border-[#1b2e4b] dark:bg-black">
                        <div onClick={() => togglePara('1')} className="relative cursor-pointer">
                            <button
                                type="button"
                                className={`  items-center  p-4 text-[14px] font-[600] text-black dark:text-dark-light  ${active === '1' ? 'w-fit border-b border-b-primary !text-primary ' : ''}`}
                            >
                                Credit Applied Invoices
                                <div className={`absolute right-3 top-5 ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-180' : ''}`}>
                                    <svg height="16" width="16" fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 6L8 10L12 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </button>
                        </div>
                        <div>
                            <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                                <div className="space-y-2 border-t border-[#E0E6ED]  p-4 text-[13px] text-black dark:border-[#1b2e4b]">
                                    <div className="w-full overflow-x-auto">
                                        <table className="w-full min-w-[600px]">
                                            <tbody className="w-full ">
                                                <tr className=" bg-[#E0E6ED]/30 px-2 text-left dark:bg-dark  dark:text-dark-light">
                                                    <th className="p-2 font-inter text-[13px]  font-[600]  md:text-[14px]">Date</th>
                                                    <th className="p-2 font-inter text-[13px]  font-[600]  md:text-[14px]">Invoice Number</th>
                                                    <th className="p-2 font-inter text-[13px]  font-[600]  md:text-[14px]">Amount Credited</th>
                                                    <th></th>
                                                </tr>

                                                {related_credits?.map((credit) => {
                                                    return (
                                                        <>
                                                            <tr className="border-b border-slate-300 dark:text-dark-light">
                                                                <td className="p-2 font-inter text-[13px] md:text-[14px]">{credit?.createdAt ? convert_date(credit?.createdAt) : null}</td>
                                                                <td className="p-2 font-inter text-[13px] md:text-[14px]">{credit?.invoice?.inv_ID || null}</td>
                                                                <td className="p-2 font-inter text-[13px] md:text-[14px]">
                                                                    {' '}
                                                                    {getCurrencySymbol(credit?.currency)} {credit?.amount}
                                                                </td>
                                                                <td className="p-2 font-inter text-[13px] md:text-[14px]">
                                                                    {' '}
                                                                    <Delete_related_credit credit={credit} />
                                                                </td>
                                                            </tr>
                                                        </>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </AnimateHeight>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Related_credits_component;
