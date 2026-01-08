'use client';
import React from 'react';
import Image from 'next/image';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { payment_badge_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import current_company_hook from '@/books-utilities/context/current_company_states';

const Payment_template = ({ payment }) => {
    // console.log(payment);
    const { current_company } = current_company_hook();
    // console.log(payment)
    return (
        <>
            {/* payment_template start */}

            <div className="relative w-full rounded-[6px] bg-white p-6 px-[40px] pb-10 pt-[40px] shadow-md dark:bg-black lg:px-[70px] lg:pt-[70px]">
                <div className="mb-6">
                    <Image
                        className="object-contain"
                        src={current_company.logo ? current_company.logo : '/books/assets/images/invoicebooks.webp'}
                        height={current_company.logo ? 40 : 25}
                        width={current_company.logo ? 80 : 171}
                        unoptimized={true}
                        alt="invoice_logo"
                    />
                </div>
                {/* company info and payment numbers start */}

                <div className="mb-4 text-right">
                    <div className="mb-[10px]">
                        <h1 className="font-montserrat text-[14px] font-bold dark:text-dark-light">Receipt</h1>
                        {payment?.payment_no ? (
                            <>
                                <p className="text-[12px]  dark:text-dark-light">Receipt ID: {payment?.payment_no}</p>
                            </>
                        ) : null}
                    </div>

                    <p className=" text-[14px] font-[500] text-primary">Amount Received</p>
                    <p className=" text-[14px] font-[500] text-primary">
                        {getCurrencySymbol(payment?.invoice?.base_currency || current_company?.base_currency) || ''} {payment?.amount_recieved || ''}
                    </p>
                </div>

                <div className=" flex flex-wrap items-start  gap-4 md:flex-nowrap md:justify-between">
                    <div className="mr-5  w-full ">
                        <div className="flex items-start justify-between border-slate-300 pb-5 text-center md:mb-5">
                            {payment?.organization ? (
                                <>
                                    <div className="w-[50%] text-left">
                                        <h2 className="text-[14px] font-light dark:text-dark-light">Received From:</h2>

                                        <h1 className="font-nunito text-[14px] font-semibold text-primary ">{(payment?.organization?.name).toUpperCase()}</h1>

                                        {payment?.organization?.address_1 ? (
                                            <>
                                                <p className="font-nunito text-[14px] font-light dark:text-dark-light">{payment?.organization?.address_1}</p>
                                            </>
                                        ) : null}

                                        {payment?.organization?.address_2 ? (
                                            <>
                                                <p className="font-nunito text-[14px] font-light dark:text-dark-light">{payment?.organization?.address_2}</p>
                                            </>
                                        ) : null}

                                        {payment?.organization?.country ? (
                                            <>
                                                <p className="font-nunito text-[14px] font-light dark:text-dark-light">{get_country(payment?.organization?.country ?? '') ?? ''}</p>
                                            </>
                                        ) : null}
                                    </div>
                                </>
                            ) : null}
                        </div>
                    </div>

                    <div className=" w-full md:max-w-[200px]">
                        {payment ? (
                            <>
                                <div className="flex items-center gap-2 md:justify-end ">
                                    <div className="">
                                        <p className="font-nunito text-[14px] font-medium dark:text-dark-light">Payment Date :</p>
                                        <p className="mt-1 font-nunito text-[14px] font-medium dark:text-dark-light">Ref # :</p>
                                        <p className="mt-1 font-nunito text-[14px] font-medium dark:text-dark-light">Payment Mode :</p>
                                    </div>{' '}
                                    <div>
                                        <p className="font-nunito text-[14px] font-light dark:text-dark-light">{payment?.payment_date ? convert_date(payment?.payment_date) : null}</p>
                                        <p className="mt-1 font-nunito text-[14px] font-light dark:text-dark-light">{payment?.payment_no || '-'}</p>
                                        <p className="mt-1 font-nunito text-[14px] font-light dark:text-dark-light">{payment?.payment_mode ?? ''}</p>
                                    </div>
                                </div>
                            </>
                        ) : null}
                    </div>
                </div>

                {/* company info and payment numbers end */}

                <div className="mb-6 flex justify-between">
                    {/* customer data start */}
                    <div className="mr-5 grid w-[50%] grid-cols-2 gap-5">
                        {payment?.contact ? (
                            <>
                                <div>
                                    {' '}
                                    <p className="font-nunito text-[14px] font-light dark:text-dark-light">Payment for:</p>
                                    <h1 className="font-nunito text-[14px] font-bold dark:text-dark-light">{payment?.contact?.name}</h1>
                                    <p className="font-nunito text-[14px] dark:text-dark-light ">{payment?.contact?.address_1 ?? ''}</p>
                                    <p className="font-nunito text-[14px] dark:text-dark-light">{payment?.contact?.city ?? ''}</p>
                                    <p className="font-nunito text-[14px] dark:text-dark-light">{get_country(payment?.contact?.country ?? '') ?? ''}</p>
                                </div>
                            </>
                        ) : null}
                    </div>
                    {/* customer data end */}
                </div>
                {/* {payment} */}

                {payment?.excess_amount > 0 ? (
                    <>
                        <div className="my-5">
                            <p className="font-semibold text-light_grey">Over payment</p>
                            <p>{payment?.excess_amount_in_base_currency || ''}</p>
                        </div>
                    </>
                ) : null}

                <div className="overflow-x-auto">
                    <div className="min-w-[750px]">
                        <table className="mb-6 w-full">
                            <tbody>
                                <tr className="bg-[#E0E6ED]/20 px-2 text-left dark:bg-dark  dark:text-dark-light">
                                    <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Invoice Number</th>
                                    <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Invoice Date</th>
                                    <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Invoice Amount</th>
                                    <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Payment Amount</th>
                                </tr>

                                {payment?.paymentRecords?.map((obj) => {
                                    return (
                                        <>
                                            <tr className="border-b border-slate-300 odd:bg-white-light/20 even:bg-white dark:odd:bg-black dark:even:bg-black">
                                                <td className="p-3 font-montserrat text-[13px] text-primary dark:text-dark-light md:text-[14px]">{obj?.invoice?.inv_ID}</td>
                                                <td className="p-3 text-[13px] dark:text-dark-light md:text-[14px]">{obj?.invoice?.createdAt ? convert_date(obj?.invoice?.createdAt) : null}</td>
                                                <td className="p-3 text-[13px] dark:text-dark-light md:text-[14px]">
                                                    {getCurrencySymbol(obj?.invoice?.base_currency)}
                                                    {obj?.invoice?.invoice_amount}
                                                </td>
                                                <td className="p-3 text-[13px] dark:text-dark-light md:text-[14px]">
                                                    {getCurrencySymbol(obj?.invoice?.base_currency)}
                                                    {obj?.amount}
                                                </td>
                                            </tr>
                                        </>
                                    );
                                })}

                                <></>
                            </tbody>
                        </table>
                    </div>
                </div>

                {payment?.is_customer_credit && (
                    <>
                        <h2 className="text-xl text-light_grey"> Over Payment</h2>
                        <p className="text-xl text-light_grey">
                            {' '}
                            {getCurrencySymbol(payment?.invoice?.base_currency || current_company?.base_currency) || ''} {payment?.amount || ''}
                        </p>
                    </>
                )}

                <div className="mb-10  text-sm ">
                    <h2 className="py-2 text-[14px] font-bold dark:text-dark-light">Notes</h2>
                    <p className="text-[14px]">{payment?.internal_notes || ''}</p>
                </div>

                {/* <div className="mt-20">
                    <div className="mx-auto flex items-center justify-center gap-3">
                        <p className="text-[7px] dark:text-dark-light">POWERED BY</p>
                        <Image src={'/books/assets/images/invoicebooks.webp'} height={'14'} width={'90'} unoptimized={true} alt="invoice_logo" />
                    </div>
                </div> */}
            </div>

            {/* payment_template snd */}
        </>
    );
};

export default Payment_template;
