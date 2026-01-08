'use client';
import React from 'react';
import Image from 'next/image';
import get_country from '@/books-utilities/utils/actions/getcountry_names';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { invoice_badge_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import current_company_hook from '@/books-utilities/context/current_company_states';

const Single_credit_note_template = ({ creditnote }) => {
    console.log(creditnote);
    const { current_company } = current_company_hook();
    const related_credits = creditnote?.creditapplications || [];

    function sumrelated_credits(data) {
        // Use the reduce method to calculate the sum of the 'amount' fields
        const totalAmount = data.reduce((sum, item) => {
            return sum + item.amount;
        }, 0);

        return totalAmount;
    }

    // Calculate total sum of (price * quantity) using reduce
    const totalSubtotal = creditnote?.credit_items?.reduce((accumulator, item) => {
        return accumulator + (item?.price || 0) * (item?.quantity || 0);
    }, 0);

    // total discount //////////
    const totalDiscount = creditnote?.credit_items?.reduce((accumulator, item) => {
        let discount = 0;
        let subTotal = item?.price * item?.quantity;
        if (item?.discount_type == '%') {
            let dicountAmount = (subTotal / 100) * item?.discount || 0;
            discount = dicountAmount;
        } else {
            discount = item?.discount || 0;
        }
        return accumulator + discount;
    }, 0);

    const taxSummary = creditnote?.credit_items
        ?.map((obj) => {
            let taxValue = obj?.tax?.value || obj?.sales_tax_value || '';
            if (taxValue) {
                let subTotal = obj?.price * obj?.quantity;
                let taxAmount = (subTotal / 100) * taxValue || 0;
                let returnObj = { taxValue: `${taxValue}%`, taxAmount };
                return returnObj;
            }
        })
        .filter((obj) => obj != undefined);

    return (
        <>
            {/* invoice_template start */}
            <div className="relative mx-auto rounded-[6px] bg-white px-[40px] pb-4 pt-[40px] shadow-cardbox dark:bg-black  lg:px-[70px] lg:pt-[70px]">
                {/* banner */}
                <div className="absolute left-[-12px] top-[-11px]">
                    <i>{invoice_badge_svg}</i>
                    <div className="absolute left-[-13px] top-[30px] w-full rotate-[314deg]">
                        <p className="text-center text-[13px] text-white">{(creditnote?.status).toUpperCase()}</p>
                    </div>
                </div>
                {/* banner */}

                <div className="mb-6 flex flex-wrap items-start justify-between gap-4 text-center md:flex-nowrap">
                    <div className="">
                        <Image
                            className="object-contain"
                            src={current_company.logo ? current_company.logo : '/books/assets/images/invoicebooks.webp'}
                            height={current_company.logo ? 40 : 25}
                            width={current_company.logo ? 80 : 171}
                            unoptimized={true}
                            alt="invoice_logo"
                        />

                        {/* company info and invoice numbers start */}
                    </div>

                    {/* <div className="text-right">
            <h1 className="text-4xl font-bold font-montserrat">CREDIT NOTE</h1>
            {creditnote?.inv_ID ? (
              <>
                <p className="text-gray-500"># {creditnote?.cn_ID}</p>
              </>
            ) : null}
          </div> */}
                </div>

                <div className="flex items-center justify-between">
                    <div className=" flex items-start justify-between text-center">
                        {creditnote?.organization ? (
                            <>
                                <div className=" text-left">
                                    <h1 className="font-nunito text-[13px] font-bold dark:text-dark-light md:text-[14px]">{(creditnote?.organization?.name).toUpperCase()}</h1>

                                    {creditnote?.organization?.country ? (
                                        <>
                                            <p className="font-nunito text-[13px] dark:text-dark-light md:text-[14px]">{get_country(creditnote?.organization?.country ?? '') ?? ''}</p>
                                        </>
                                    ) : null}
                                </div>
                            </>
                        ) : null}
                    </div>

                    <div className=" ">
                        <h1 className="mb-2 font-montserrat text-[14px] font-bold dark:text-dark-light">CREDIT NOTE</h1>

                        <div className="mb-1">
                            {creditnote?.cn_ID ? (
                                <>
                                    <p className="text-[12px] dark:text-dark-light ">Credit Note #: {creditnote?.cn_ID || ''}</p>
                                </>
                            ) : null}
                        </div>

                        {/* <p className="text-[14px] font-[500] text-primary dark:text-dark-light">Credits Remaining</p>
                        <p className=" text-[14px] font-[500] text-primary dark:text-dark-light">
                            {getCurrencySymbol(creditnote?.base_currency || current_company?.base_currency) || ''} {creditnote?.remaining_credit_amount || ''}
                        </p> */}
                    </div>
                </div>

                {/* company info and invoice numbers end */}

                <div className="mb-6 flex  flex-wrap items-start justify-between gap-5 pt-6 md:flex-nowrap">
                    {/* customer data start */}
                    <div className="mr-5 grid grid-cols-2 gap-5 md:w-[55%]">
                        {creditnote?.contact ? (
                            <>
                                <div>
                                    {' '}
                                    <p className="font-nunito text-[14px] font-[300] dark:text-dark-light">Bill To:</p>
                                    <h1 className="font-nunito text-[14px]   font-semibold text-primary">{creditnote?.contact?.name}</h1>
                                    <p className="font-nunito text-[14px] font-[300] dark:text-dark-light">{get_country(creditnote?.contact?.country ?? '') ?? ''}</p>
                                </div>
                            </>
                        ) : null}
                    </div>
                    {/* customer data end */}
                    {/* invoice data start */}
                    <div className="md:w-[38%] ">
                        <table className="w-full">
                            <tbody>
                                <div className=" flex items-center justify-end gap-10">
                                    <span className="font-nunito text-[14px] font-[500] dark:text-dark-light">Credit date:</span>
                                    <span className="">
                                        {' '}
                                        <p className="text-right font-nunito text-[12px] font-[300] dark:text-dark-light">{creditnote?.createdAt ? convert_date(creditnote?.createdAt) : null}</p>
                                    </span>
                                </div>
                            </tbody>
                        </table>
                    </div>
                    {/* invoice data end */}
                </div>
                <div className="overflow-x-auto">
                    <table className="mb-6 w-full min-w-[600px]">
                        <tbody>
                            <tr className="bg-grey_light px-2 text-left dark:bg-dark  dark:text-dark-light ">
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">#</th>
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Item & Description</th>
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Qty</th>
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Rate</th>
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Discount</th>
                                <th className="p-3 font-nunito text-[13px]  font-[600] md:text-[14px]">Tax</th>
                                <th className="p-3 text-right font-nunito text-[13px]  font-[600] md:text-[14px]">Amount</th>
                            </tr>
                            {creditnote?.credit_items?.map((obj, index) => {
                                return (
                                    <>
                                        <tr className="border-b border-slate-300 odd:bg-white-light/20 even:bg-white dark:bg-transparent dark:text-dark-light">
                                            <td className="p-3 font-montserrat text-[13px] md:text-[14px] ">{index + 1}</td>
                                            <td className="p-3 font-montserrat text-[13px] md:text-[14px] ">{obj?.title}</td>
                                            <td className="p-3 text-[13px] md:text-[14px] ">{obj?.quantity}</td>
                                            <td className="p-3 text-[13px] md:text-[14px] ">{obj?.price}</td>
                                            <td className="p-3 text-[13px] md:text-[14px] ">
                                                {obj?.discount}
                                                {obj?.discount_type}
                                            </td>
                                            <td className="p-3 text-[13px] md:text-[14px]">
                                                {' '}
                                                {/* {obj?.tax?.value} */}
                                                {obj?.tax?.value ? <>{obj?.tax?.value}%</> : <></>}
                                            </td>
                                            <td className="p-3 text-right text-[13px] md:text-[14px]">{obj?.amount}</td>
                                        </tr>
                                    </>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <table className="flex flex-col justify-end rounded-md border p-4 dark:border-dark md:flex-row">
                    <div></div>
                    <tbody className="w-full dark:text-dark-light md:w-[40%]">
                        <div className="flex justify-between">
                            <span className="p-1 text-[14px] font-medium dark:text-dark-light md:text-[14px]">Sub Total</span>

                            <span className="  text-right text-[14px] font-light dark:text-dark-light">{totalSubtotal || 0}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="p-1 text-[14px] font-medium dark:text-dark-light md:text-[14px]">Discount</span>

                            <span className="  text-right text-[14px] font-light dark:text-dark-light">{totalDiscount || 0}</span>
                        </div>
                        {taxSummary?.map((obj, index) => {
                            return (
                                <>
                                    <div className="flex justify-between">
                                        <span className="p-1 text-[14px] dark:text-dark-light md:text-[14px]">
                                            VAT{index + 1} ({obj?.taxValue})
                                        </span>

                                        <span className="  text-right text-[14px] dark:text-dark-light md:text-[14px]">{obj?.taxAmount}</span>
                                    </div>
                                </>
                            );
                        })}
                        <div className=" flex justify-between ">
                            <td className="px-2 py-2 text-[13px] font-[500] md:text-[14px]">Shipping Charges</td>

                            <td className="py-2  text-right text-[13px] md:text-[14px]">{creditnote?.shipping_cost}</td>
                        </div>
                        <div className=" flex justify-between ">
                            <td className="px-2 py-2 text-[13px] font-[500] md:text-[14px]">Adjustment</td>

                            <td className="py-2 text-right text-[13px] md:text-[14px] ">{creditnote?.adjustment}</td>
                        </div>
                        <div className=" flex justify-between ">
                            <td className="px-2 py-2 text-[13px] font-[500] md:text-[14px]">Deposit</td>

                            <td className="py-2 text-right text-[13px] font-[600] text-[#F00] md:text-[14px]">(-) {creditnote?.deposit}</td>
                        </div>

                        <div className=" flex justify-between ">
                            <td className="px-2 py-2 text-[13px] font-[500] md:text-[14px]">Credits Used</td>

                            <td className="py-2 text-right text-[13px] font-[600] text-[#F00] md:text-[14px]">(-) {sumrelated_credits(related_credits)}</td>
                        </div>

                        <div className="flex justify-between font-bold">
                            <td className="px-2 py-2 text-[13px]  font-[500] md:text-[14px]">Total</td>

                            <td className="pt-2 text-right text-[13px] font-[600] md:text-[14px]">
                                {getCurrencySymbol(creditnote?.base_currency)} {creditnote?.total_credit_amount}
                            </td>
                        </div>

                        <div className="flex justify-between font-bold">
                            <td className="px-2 py-2 text-[13px]  font-[500] md:text-[14px]">Credits remaining</td>

                            <td className="pt-2 text-right text-[13px] font-[600] md:text-[14px]">
                                {getCurrencySymbol(creditnote?.base_currency)} {creditnote?.remaining_credit_amount}
                            </td>
                        </div>
                    </tbody>
                </table>

                <div className="mb-12">
                    {creditnote?.notes && (
                        <>
                            <h2 className="mt-4 text-[14px] font-[700]">Notes</h2>
                            <p className="mt-2 text-[14px] text-[#0E1726]">{creditnote?.notes}</p>
                        </>
                    )}

                    {creditnote?.description && (
                        <>
                            <h2 className="mt-4 text-[14px] font-[700]">Statement Description</h2>
                            <p className="mt-2 text-[14px] text-[#0E1726]">{creditnote?.description}</p>
                        </>
                    )}
                </div>
            </div>

            {/* invoice_template and */}
        </>
    );
};

export default Single_credit_note_template;
