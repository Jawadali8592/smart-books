"use client"
import { invoice_badge_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import Image from 'next/image';
import React from 'react';

const Single_journal_template = ({ journal }) => {
    const { current_company } = current_company_hook();

    return (
        <>
            <div className="relative mx-auto h-full w-[97%] bg-white p-8 shadow-md dark:bg-black">
                {/* banner */}
                <div className="absolute left-[-12px] top-[-11px]">
                    <i>{invoice_badge_svg}</i>
                    <div className="absolute left-[-13px] top-[30px] w-full rotate-[314deg]">
                        <p className="text-center text-[12px] text-white">{(journal?.status).toUpperCase()}</p>
                    </div>
                </div>
                {/* banner */}

                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-center md:flex-nowrap">
                    <Image
                        className="object-contain"
                        src={current_company.logo ? current_company.logo : '/books/assets/images/invoicebooks.webp'}
                        height={current_company.logo ? 40 : 25}
                        width={current_company.logo ? 80 : 171}
                        unoptimized={true}
                        alt="invoice_logo"
                    />
                    <div className="text-left dark:text-dark-light md:text-right">
                        <h1 className="font-montserrat text-[14px] font-bold">JOURNAL</h1>
                        {journal?.jr_ID ? (
                            <>
                                <p className="mt-2 text-[14px]">journal# {journal?.jr_ID}</p>
                            </>
                        ) : null}
                    </div>
                </div>

                {/* company info and invoice numbers end */}

                <div className="mt-32 flex flex-wrap justify-between gap-4 pb-6 md:flex-nowrap">
                    {/* customer data start */}
                    <div className="mr-5 grid w-[50%] grid-cols-2 gap-5">
                        {journal?.notes ? (
                            <>
                                <div className="dark:text-dark-light">
                                    {' '}
                                    <h1 className="font-inter text-[14px] font-[600]">Notes:</h1>
                                    <p className="mt-[6px] font-inter text-[12px] font-[300] md:text-[14px]">{journal?.notes ?? ''}</p>
                                </div>
                            </>
                        ) : null}
                    </div>
                    {/* customer data end */}
                    {/* invoice data start */}
                    <div className="w-[250px] dark:text-dark-light ">
                        <div className="flex justify-between ">
                            <div className="font-inter text-[12px] font-[500] md:text-[14px]">Date:</div>{' '}
                            <p className=" font-inter text-[12px] font-[300]">{journal?.date ? convert_date(journal?.date) : null}</p>
                        </div>
                        <div className="mt-4 flex justify-between">
                            <div className="font-inter text-[12px] font-[500] md:text-[14px]">Reference Number :</div>

                            <p className=" font-inter text-[12px] font-[300]">{journal?.ref_no ? journal?.ref_no : null}</p>
                        </div>
                    </div>
                    {/* invoice data end */}
                </div>

                <div className="overflow-x-auto">
                    <table className="mb-6 w-full min-w-[700px]">
                        <tbody>
                            <tr className="bg-light_bg_grey  px-2 text-left dark:bg-dark  dark:text-dark-light">
                                <th className="p-2 font-inter text-[13px] font-normal md:text-[14px]">Account</th>
                                <th className="p-2 font-inter text-[13px] font-normal md:text-[14px]">Contact</th>

                                <th className="p-2 font-inter text-[13px] font-normal md:text-[14px]">Tax</th>
                                <th className="p-2 text-right font-inter text-[13px] font-normal md:text-[14px]">Debit</th>
                                <th className="p-2 text-right font-inter text-[13px] font-normal md:text-[14px]">Credit</th>
                            </tr>
                            {journal?.manual_journals_lists?.map((obj, index) => {
                                return (
                                    <>
                                        <tr className="border-b border-slate-300 odd:bg-white-light/20 even:bg-white dark:text-dark-light dark:odd:bg-black dark:even:bg-black">
                                            <td className="p-2 font-montserrat text-[13px] md:text-[14px]">{obj?.chart_of_account?.account_name || ''}</td>
                                            <td className="p-2 text-[13px] md:text-[14px]">{obj?.contact?.name || ''}</td>

                                            <td className="p-2 text-[13px] md:text-[14px]">
                                                {' '}
                                                {/* {obj?.tax?.value} */}
                                                {obj?.tax?.value ? <>{obj?.tax?.value}%</> : <></>}
                                            </td>

                                            <td className="p-2 text-right text-[13px] md:text-[14px]">{obj?.is_credit == false ? obj?.amount || '' : ''}</td>
                                            <td className="p-2 text-right text-[13px] md:text-[14px]">{obj?.is_credit == true ? obj?.amount || '' : ''}</td>
                                        </tr>
                                    </>
                                );
                            })}
                        </tbody>
                    </table>{' '}
                </div>
                <div className=" flex justify-end rounded-[6px] border pt-4 dark:border-dark">
                    <div className="flex max-w-[400px] justify-end">
                        <div className="mx-auto max-w-md rounded-md  p-4 ">
                            {/* Rows */}
                            {journal?.manual_journals_lists?.map((obj, index) => {
                                return (
                                    <>
                                        <div className="grid grid-cols-3 py-2 text-sm">
                                            <div className="dark:text-dark-light">{obj?.tax?.name || ''}</div>
                                            <div className="pr-4 text-right dark:text-dark-light">{obj?.is_credit == false ? (obj?.tax?.value * obj?.amount) / 100 || '' : ''}</div>
                                            <div className="text-right dark:text-dark-light">{obj?.is_credit == true ? (obj?.tax?.value * obj?.amount) / 100 || '' : ''}</div>
                                        </div>
                                    </>
                                );
                            })}

                            {/* Total */}
                            <div className="mt-2 grid grid-cols-3 gap-10 py-2  text-[14px] font-[600] dark:text-dark-light">
                                <div>Total</div>
                                <div className="text-right ">
                                    {getCurrencySymbol(journal?.currency)}
                                    {journal?.total_debit}
                                </div>
                                <div className="text-right">
                                    {getCurrencySymbol(journal?.currency)}
                                    {journal?.total_credit}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Single_journal_template;
